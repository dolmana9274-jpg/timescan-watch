package com.timescan.watch.data

import java.text.NumberFormat
import java.util.Locale

enum class AuthVerdict {
    AUTHENTIC_LIKELY,
    NEEDS_CHECK,
    FAKE_SUSPECTED;

    companion object {
        fun fromString(raw: String?): AuthVerdict = when (raw?.uppercase()) {
            "FAKE_SUSPECTED" -> FAKE_SUSPECTED
            "NEEDS_CHECK" -> NEEDS_CHECK
            else -> AUTHENTIC_LIKELY
        }
    }
}

enum class CheckStatus {
    PASS,
    WARN,
    FAIL;

    companion object {
        fun fromString(raw: String?): CheckStatus = when (raw?.uppercase()) {
            "FAIL" -> FAIL
            "WARN" -> WARN
            else -> PASS
        }
    }
}

data class AuthCheckItem(
    val part: String,
    val status: CheckStatus,
    val detail: String,
)

data class WatchCatalogEntry(
    val id: String,
    val brand: String,
    val modelName: String,
    val refNumber: String,
    val movement: String,
    val caseMm: Int,
    val waterResist: String,
    val crystal: String,
    val retailPrice: Long,
    val usedAvg: Long,
    val usedMin: Long,
    val usedMax: Long,
    val dialTheme: String,
    val summary: String,
    val authTips: List<String>,
)

data class WatchAppraisalResult(
    val isWatch: Boolean,
    val brand: String,
    val modelName: String,
    val refNumber: String,
    val movement: String,
    val caseMm: Int,
    val waterResist: String,
    val crystal: String,
    val retailPrice: Long,
    val usedAvg: Long,
    val usedMin: Long,
    val usedMax: Long,
    val confidence: Int,
    val summary: String,
    val authVerdict: AuthVerdict,
    val authScore: Int,
    val authHeadline: String,
    val authChecks: List<AuthCheckItem>,
    val authTips: List<String>,
    val dialTheme: String = "prx-blue",
    val engineMode: String = "Gemini 4 비전 AI",
    val latencyMs: Long = 0L,
)

data class ScanHistoryRecord(
    val id: Long,
    val timestamp: String,
    val brand: String,
    val modelName: String,
    val authVerdict: AuthVerdict,
    val authScore: Int,
    val retailPrice: Long,
    val estimatedUsedPrice: Long,
    val dialTheme: String,
)

fun formatKrw(amount: Long): String {
    return NumberFormat.getNumberInstance(Locale.KOREA).format(amount) + "원"
}

fun formatManwon(amount: Long): String {
    val man = Math.round(amount / 10000.0)
    return NumberFormat.getNumberInstance(Locale.KOREA).format(man) + "만"
}
