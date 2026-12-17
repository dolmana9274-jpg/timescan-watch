package com.timescan.watch.ui.main

import android.app.Application
import android.content.Context
import android.graphics.Bitmap
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import com.timescan.watch.data.AuthVerdict
import com.timescan.watch.data.DataRepository
import com.timescan.watch.data.ScanHistoryRecord
import com.timescan.watch.data.WatchAppraisalResult
import com.timescan.watch.data.WatchCatalogEntry
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch
import org.json.JSONArray
import org.json.JSONObject
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale
import kotlin.math.roundToLong

enum class AppTab {
    SCANNER,
    CATALOG,
    HISTORY
}

data class MainUiState(
    val activeTab: AppTab = AppTab.SCANNER,
    val apiKey: String = "",
    val frontBitmap: Bitmap? = null,
    val backBitmap: Bitmap? = null,
    val certBitmap: Bitmap? = null,
    val activePresetId: String? = null,
    val imageSizeKb: Int = 0,
    val isAnalyzing: Boolean = false,
    val errorMessage: String? = null,
    val result: WatchAppraisalResult? = null,
    val hasFullBox: Boolean = true,
    val conditionGrade: String = "A급",
    val catalog: List<WatchCatalogEntry> = DataRepository.catalog,
    val history: List<ScanHistoryRecord> = emptyList(),
) {
    fun calculateAdjustedUsedPrice(): Long {
        val r = result ?: return 0L
        if (r.authVerdict == AuthVerdict.FAKE_SUSPECTED) return 0L
        var factor = 1.0
        if (!hasFullBox) factor *= 0.90
        when (conditionGrade) {
            "S급" -> factor *= 1.08
            "B급" -> factor *= 0.86
        }
        val raw = r.usedAvg * factor
        return ((raw / 5000.0).roundToLong() * 5000L).coerceAtLeast(10_000L)
    }

    fun calculateQuickSalePrice(): Long {
        val adj = calculateAdjustedUsedPrice()
        if (adj <= 0L) return 0L
        return ((adj * 0.92 / 5000.0).roundToLong() * 5000L).coerceAtLeast(10_000L)
    }

    fun calculateRetailDiscountPct(): Int {
        val r = result ?: return 0
        val adj = calculateAdjustedUsedPrice()
        if (r.retailPrice <= 0L || adj <= 0L) return 0
        return (((r.retailPrice - adj).toDouble() / r.retailPrice) * 100.0).toInt()
    }
}

class MainScreenViewModel(application: Application) : AndroidViewModel(application) {

    private val prefs = application.getSharedPreferences("timescan_prefs", Context.MODE_PRIVATE)

    private val _uiState = MutableStateFlow(
        MainUiState(
            apiKey = prefs.getString("gemini_api_key", "") ?: "",
            history = loadHistoryFromPrefs()
        )
    )
    val uiState: StateFlow<MainUiState> = _uiState.asStateFlow()

    fun selectTab(tab: AppTab) {
        _uiState.update { it.copy(activeTab = tab) }
    }

    fun saveApiKey(newKey: String) {
        val trimmed = newKey.trim()
        prefs.edit().putString("gemini_api_key", trimmed).apply()
        _uiState.update { it.copy(apiKey = trimmed, errorMessage = null) }
    }

    fun setHasFullBox(fullBox: Boolean) {
        _uiState.update { it.copy(hasFullBox = fullBox) }
    }

    fun setConditionGrade(grade: String) {
        _uiState.update { it.copy(conditionGrade = grade) }
    }

    fun clearError() {
        _uiState.update { it.copy(errorMessage = null) }
    }

    fun onFrontPhotoCaptured(bitmap: Bitmap) {
        val (_, kb) = DataRepository.compressBitmapToBase64(bitmap)
        _uiState.update {
            it.copy(
                frontBitmap = bitmap,
                activePresetId = null,
                imageSizeKb = kb,
                errorMessage = null
            )
        }
        runAppraisal()
    }

    fun onExtraPhotoCaptured(bitmap: Bitmap, isBackPhoto: Boolean) {
        _uiState.update {
            if (isBackPhoto) it.copy(backBitmap = bitmap, errorMessage = null)
            else it.copy(certBitmap = bitmap, errorMessage = null)
        }
        val st = _uiState.value
        if (st.frontBitmap != null || !st.activePresetId.isNullOrBlank()) {
            runAppraisal(presetId = st.activePresetId)
        }
    }

    fun clearExtraPhoto(isBackPhoto: Boolean) {
        _uiState.update {
            if (isBackPhoto) it.copy(backBitmap = null) else it.copy(certBitmap = null)
        }
    }

    fun runPresetSample(presetId: String) {
        _uiState.update {
            it.copy(
                activeTab = AppTab.SCANNER,
                frontBitmap = null,
                activePresetId = presetId,
                imageSizeKb = 0,
                errorMessage = null
            )
        }
        runAppraisal(presetId = presetId)
    }

    fun runAppraisal(presetId: String? = _uiState.value.activePresetId) {
        val snapshot = _uiState.value
        if (snapshot.frontBitmap == null && presetId.isNullOrBlank()) return

        _uiState.update { it.copy(isAnalyzing = true, errorMessage = null) }
        viewModelScope.launch {
            try {
                val appraisal = DataRepository.analyzeWatch(
                    frontBitmap = snapshot.frontBitmap,
                    backBitmap = snapshot.backBitmap,
                    certBitmap = snapshot.certBitmap,
                    presetId = presetId,
                    apiKey = snapshot.apiKey
                )
                _uiState.update { state ->
                    val updated = state.copy(isAnalyzing = false, result = appraisal)
                    val record = ScanHistoryRecord(
                        id = System.currentTimeMillis(),
                        timestamp = SimpleDateFormat("MM.dd HH:mm", Locale.KOREA).format(Date()),
                        brand = appraisal.brand,
                        modelName = appraisal.modelName,
                        authVerdict = appraisal.authVerdict,
                        authScore = appraisal.authScore,
                        retailPrice = appraisal.retailPrice,
                        estimatedUsedPrice = updated.calculateAdjustedUsedPrice(),
                        dialTheme = appraisal.dialTheme
                    )
                    val newHistory = (listOf(record) + state.history).take(20)
                    saveHistoryToPrefs(newHistory)
                    updated.copy(history = newHistory)
                }
            } catch (e: Exception) {
                _uiState.update {
                    it.copy(
                        isAnalyzing = false,
                        errorMessage = e.message ?: "시계 사진 판독 중 오류가 발생했습니다."
                    )
                }
            }
        }
    }

    fun clearHistory() {
        prefs.edit().remove("scan_history").apply()
        _uiState.update { it.copy(history = emptyList()) }
    }

    private fun saveHistoryToPrefs(list: List<ScanHistoryRecord>) {
        val arr = JSONArray()
        for (item in list) {
            arr.put(
                JSONObject().apply {
                    put("id", item.id)
                    put("timestamp", item.timestamp)
                    put("brand", item.brand)
                    put("modelName", item.modelName)
                    put("authVerdict", item.authVerdict.name)
                    put("authScore", item.authScore)
                    put("retailPrice", item.retailPrice)
                    put("estimatedUsedPrice", item.estimatedUsedPrice)
                    put("dialTheme", item.dialTheme)
                }
            )
        }
        prefs.edit().putString("scan_history", arr.toString()).apply()
    }

    private fun loadHistoryFromPrefs(): List<ScanHistoryRecord> {
        val raw = prefs.getString("scan_history", null) ?: return emptyList()
        return try {
            val arr = JSONArray(raw)
            val list = mutableListOf<ScanHistoryRecord>()
            for (i in 0 until arr.length()) {
                val o = arr.optJSONObject(i) ?: continue
                list.add(
                    ScanHistoryRecord(
                        id = o.optLong("id"),
                        timestamp = o.optString("timestamp"),
                        brand = o.optString("brand"),
                        modelName = o.optString("modelName"),
                        authVerdict = AuthVerdict.fromString(o.optString("authVerdict")),
                        authScore = o.optInt("authScore", 90),
                        retailPrice = o.optLong("retailPrice"),
                        estimatedUsedPrice = o.optLong("estimatedUsedPrice"),
                        dialTheme = o.optString("dialTheme", "prx-blue")
                    )
                )
            }
            list
        } catch (_: Exception) {
            emptyList()
        }
    }
}
