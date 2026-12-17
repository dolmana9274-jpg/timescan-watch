package com.timescan.watch.ui.main

import android.content.Context
import android.content.Intent
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.graphics.Matrix
import android.media.ExifInterface
import android.net.Uri
import android.widget.Toast
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.PickVisualMediaRequest
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.NavigationBar
import androidx.compose.material3.NavigationBarItem
import androidx.compose.material3.NavigationBarItemDefaults
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.asImageBitmap
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.PasswordVisualTransformation
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextDecoration
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.core.content.FileProvider
import androidx.lifecycle.viewmodel.compose.viewModel
import com.timescan.watch.data.AuthCheckItem
import com.timescan.watch.data.AuthVerdict
import com.timescan.watch.data.CheckStatus
import com.timescan.watch.data.DataRepository
import com.timescan.watch.data.ScanHistoryRecord
import com.timescan.watch.data.WatchAppraisalResult
import com.timescan.watch.data.WatchCatalogEntry
import com.timescan.watch.data.formatKrw
import com.timescan.watch.data.formatManwon
import com.timescan.watch.ui.theme.AmberWarn
import com.timescan.watch.ui.theme.BlueStrong
import com.timescan.watch.ui.theme.CyanAccent
import com.timescan.watch.ui.theme.EmeraldOk
import com.timescan.watch.ui.theme.NavyBg
import com.timescan.watch.ui.theme.NavyBorder
import com.timescan.watch.ui.theme.NavyCard
import com.timescan.watch.ui.theme.NavySoft
import com.timescan.watch.ui.theme.RoseDanger
import com.timescan.watch.ui.theme.TextPrimary
import com.timescan.watch.ui.theme.TextSecondary
import com.timescan.watch.ui.theme.TimeScanTheme
import java.io.File

enum class PhotoTarget {
    FRONT,
    BACK,
    CERT
}

@Composable
fun MainScreen(
    viewModel: MainScreenViewModel = viewModel(),
) {
    val uiState by viewModel.uiState.collectAsState()
    val context = LocalContext.current

    var showApiKeyDialog by remember { mutableStateOf(false) }
    var pendingPhotoTarget by remember { mutableStateOf(PhotoTarget.FRONT) }
    var pendingCameraUri by remember { mutableStateOf<Uri?>(null) }

    val handleBitmapSelected: (Bitmap?, PhotoTarget) -> Unit = { bmp, target ->
        if (bmp != null) {
            when (target) {
                PhotoTarget.FRONT -> viewModel.onFrontPhotoCaptured(bmp)
                PhotoTarget.BACK -> viewModel.onExtraPhotoCaptured(bmp, isBackPhoto = true)
                PhotoTarget.CERT -> viewModel.onExtraPhotoCaptured(bmp, isBackPhoto = false)
            }
        } else {
            Toast.makeText(context, "이미지를 불러오지 못했습니다.", Toast.LENGTH_SHORT).show()
        }
    }

    val cameraLauncher = rememberLauncherForActivityResult(
        contract = ActivityResultContracts.TakePicture()
    ) { success ->
        val uri = pendingCameraUri
        if (success && uri != null) {
            val bmp = decodeBitmapWithOrientation(context, uri)
            handleBitmapSelected(bmp, pendingPhotoTarget)
        }
    }

    val photoPickerLauncher = rememberLauncherForActivityResult(
        contract = ActivityResultContracts.PickVisualMedia()
    ) { uri ->
        if (uri != null) {
            val bmp = decodeBitmapWithOrientation(context, uri)
            handleBitmapSelected(bmp, pendingPhotoTarget)
        }
    }

    val launchCamera: (PhotoTarget) -> Unit = { target ->
        try {
            pendingPhotoTarget = target
            val dir = File(context.cacheDir, "watch_captures").apply { mkdirs() }
            val file = File(dir, "capture_${System.currentTimeMillis()}.jpg")
            val uri = FileProvider.getUriForFile(context, "${context.packageName}.fileprovider", file)
            pendingCameraUri = uri
            cameraLauncher.launch(uri)
        } catch (e: Exception) {
            Toast.makeText(context, "카메라를 실행할 수 없어 앨범을 엽니다.", Toast.LENGTH_SHORT).show()
            photoPickerLauncher.launch(PickVisualMediaRequest(ActivityResultContracts.PickVisualMedia.ImageOnly))
        }
    }

    val launchGallery: (PhotoTarget) -> Unit = { target ->
        pendingPhotoTarget = target
        photoPickerLauncher.launch(PickVisualMediaRequest(ActivityResultContracts.PickVisualMedia.ImageOnly))
    }

    if (showApiKeyDialog) {
        ApiKeySettingDialog(
            currentKey = uiState.apiKey,
            onDismiss = { showApiKeyDialog = false },
            onSave = { key ->
                viewModel.saveApiKey(key)
                showApiKeyDialog = false
                val msg = if (key.isNotBlank()) "Gemini 4 비전 AI가 활성화되었습니다." else "내장 데모 엔진으로 동작합니다."
                Toast.makeText(context, msg, Toast.LENGTH_SHORT).show()
            }
        )
    }

    TimeScanContent(
        uiState = uiState,
        onSelectTab = viewModel::selectTab,
        onOpenApiKey = { showApiKeyDialog = true },
        onLaunchCamera = launchCamera,
        onLaunchGallery = launchGallery,
        onClearExtra = viewModel::clearExtraPhoto,
        onRunPreset = viewModel::runPresetSample,
        onReAnalyze = { viewModel.runAppraisal() },
        onToggleBox = viewModel::setHasFullBox,
        onSelectGrade = viewModel::setConditionGrade,
        onShareResult = { shareAppraisalReport(context, uiState) },
        onClearHistory = viewModel::clearHistory,
        onDismissError = viewModel::clearError,
    )
}

@Composable
fun TimeScanContent(
    uiState: MainUiState,
    onSelectTab: (AppTab) -> Unit,
    onOpenApiKey: () -> Unit,
    onLaunchCamera: (PhotoTarget) -> Unit,
    onLaunchGallery: (PhotoTarget) -> Unit,
    onClearExtra: (Boolean) -> Unit,
    onRunPreset: (String) -> Unit,
    onReAnalyze: () -> Unit,
    onToggleBox: (Boolean) -> Unit,
    onSelectGrade: (String) -> Unit,
    onShareResult: () -> Unit,
    onClearHistory: () -> Unit,
    onDismissError: () -> Unit,
) {
    Scaffold(
        containerColor = NavyBg,
        topBar = {
            AppTopBar(
                hasApiKey = uiState.apiKey.isNotBlank(),
                onOpenApiKey = onOpenApiKey
            )
        },
        bottomBar = {
            NavigationBar(
                containerColor = Color(0xFF0F172A),
                tonalElevation = 0.dp,
                modifier = Modifier.navigationBarsPadding()
            ) {
                val navColors = NavigationBarItemDefaults.colors(
                    selectedIconColor = CyanAccent,
                    selectedTextColor = CyanAccent,
                    indicatorColor = CyanAccent.copy(alpha = 0.16f),
                    unselectedIconColor = TextSecondary,
                    unselectedTextColor = TextSecondary
                )
                NavigationBarItem(
                    selected = uiState.activeTab == AppTab.SCANNER,
                    onClick = { onSelectTab(AppTab.SCANNER) },
                    icon = { Text("📸", fontSize = 18.sp) },
                    label = { Text("시계 판독", fontWeight = FontWeight.Bold) },
                    colors = navColors
                )
                NavigationBarItem(
                    selected = uiState.activeTab == AppTab.CATALOG,
                    onClick = { onSelectTab(AppTab.CATALOG) },
                    icon = { Text("📖", fontSize = 18.sp) },
                    label = { Text("시세·구별 도감", fontWeight = FontWeight.Bold) },
                    colors = navColors
                )
                NavigationBarItem(
                    selected = uiState.activeTab == AppTab.HISTORY,
                    onClick = { onSelectTab(AppTab.HISTORY) },
                    icon = { Text("🕘", fontSize = 18.sp) },
                    label = { Text("판독 기록 (${uiState.history.size})", fontWeight = FontWeight.Bold) },
                    colors = navColors
                )
            }
        }
    ) { innerPadding ->
        Box(
            modifier = Modifier
                .fillMaxSize()
                .padding(innerPadding)
        ) {
            when (uiState.activeTab) {
                AppTab.SCANNER -> ScannerScreenTab(
                    uiState = uiState,
                    onLaunchCamera = onLaunchCamera,
                    onLaunchGallery = onLaunchGallery,
                    onClearExtra = onClearExtra,
                    onRunPreset = onRunPreset,
                    onReAnalyze = onReAnalyze,
                    onToggleBox = onToggleBox,
                    onSelectGrade = onSelectGrade,
                    onShareResult = onShareResult,
                    onDismissError = onDismissError,
                )
                AppTab.CATALOG -> CatalogScreenTab(
                    catalog = uiState.catalog,
                    onSimulateWatch = onRunPreset
                )
                AppTab.HISTORY -> HistoryScreenTab(
                    history = uiState.history,
                    onClearHistory = onClearHistory
                )
            }
        }
    }
}

@Composable
private fun AppTopBar(
    hasApiKey: Boolean,
    onOpenApiKey: () -> Unit,
) {
    Surface(
        color = Color(0xFF0F172A),
        border = BorderStroke(1.dp, NavyBorder),
        modifier = Modifier.fillMaxWidth()
    ) {
        Row(
            modifier = Modifier
                .statusBarsPadding()
                .fillMaxWidth()
                .padding(horizontal = 16.dp, vertical = 12.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.SpaceBetween
        ) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Box(
                    modifier = Modifier
                        .size(36.dp)
                        .clip(RoundedCornerShape(10.dp))
                        .background(Brush.linearGradient(listOf(CyanAccent, BlueStrong))),
                    contentAlignment = Alignment.Center
                ) {
                    Text("⌚", fontSize = 18.sp)
                }
                Spacer(modifier = Modifier.width(10.dp))
                Column {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Text(
                            text = "TimeScan",
                            color = TextPrimary,
                            fontWeight = FontWeight.ExtraBold,
                            fontSize = 18.sp
                        )
                        Spacer(modifier = Modifier.width(6.dp))
                        Text(
                            text = "타임스캔",
                            color = CyanAccent,
                            fontWeight = FontWeight.Bold,
                            fontSize = 13.sp
                        )
                    }
                    Text(
                        text = "AI 시계 가품 판독 & 시장 시세 감정기",
                        color = TextSecondary,
                        fontSize = 11.sp
                    )
                }
            }

            Surface(
                shape = RoundedCornerShape(999.dp),
                color = NavyCard,
                border = BorderStroke(1.dp, if (hasApiKey) EmeraldOk.copy(alpha = 0.6f) else NavyBorder),
                modifier = Modifier.clickable { onOpenApiKey() }
            ) {
                Row(
                    modifier = Modifier.padding(horizontal = 12.dp, vertical = 7.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Box(
                        modifier = Modifier
                            .size(8.dp)
                            .clip(CircleShape)
                            .background(if (hasApiKey) EmeraldOk else AmberWarn)
                    )
                    Spacer(modifier = Modifier.width(6.dp))
                    Text(
                        text = if (hasApiKey) "Gemini 4 활성" else "AI 키 설정",
                        color = TextPrimary,
                        fontSize = 12.sp,
                        fontWeight = FontWeight.Bold
                    )
                }
            }
        }
    }
}

@Composable
private fun ScannerScreenTab(
    uiState: MainUiState,
    onLaunchCamera: (PhotoTarget) -> Unit,
    onLaunchGallery: (PhotoTarget) -> Unit,
    onClearExtra: (Boolean) -> Unit,
    onRunPreset: (String) -> Unit,
    onReAnalyze: () -> Unit,
    onToggleBox: (Boolean) -> Unit,
    onSelectGrade: (String) -> Unit,
    onShareResult: () -> Unit,
    onDismissError: () -> Unit,
) {
    Column(
        modifier = Modifier
            .fillMaxSize()
            .verticalScroll(rememberScrollState())
            .padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        // Error Banner if any
        if (!uiState.errorMessage.isNullOrBlank()) {
            Card(
                colors = CardDefaults.cardColors(containerColor = RoseDanger.copy(alpha = 0.16f)),
                border = BorderStroke(1.dp, RoseDanger),
                shape = RoundedCornerShape(12.dp)
            ) {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(12.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.SpaceBetween
                ) {
                    Text(
                        text = "⚠️ ${uiState.errorMessage}",
                        color = Color(0xFFFDA4AF),
                        fontSize = 13.sp,
                        modifier = Modifier.weight(1f)
                    )
                    TextButton(onClick = onDismissError) {
                        Text("닫기", color = TextPrimary)
                    }
                }
            }
        }

        // 1. Camera Viewfinder & Photo Capture Card
        Card(
            colors = CardDefaults.cardColors(containerColor = NavyCard),
            border = BorderStroke(1.dp, NavyBorder),
            shape = RoundedCornerShape(18.dp)
        ) {
            Column(modifier = Modifier.padding(16.dp)) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text(
                        text = "1. 시계 촬영 또는 사진 불러오기",
                        color = TextPrimary,
                        fontWeight = FontWeight.Bold,
                        fontSize = 15.sp
                    )
                    Text(
                        text = "정면 다이얼 접사",
                        color = CyanAccent,
                        fontSize = 11.sp,
                        fontWeight = FontWeight.Bold
                    )
                }

                Spacer(modifier = Modifier.height(12.dp))

                // Viewfinder Preview Box
                Box(
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(220.dp)
                        .clip(RoundedCornerShape(14.dp))
                        .background(Color(0xFF070C17))
                        .border(1.dp, NavyBorder, RoundedCornerShape(14.dp)),
                    contentAlignment = Alignment.Center
                ) {
                    when {
                        uiState.frontBitmap != null -> {
                            Image(
                                bitmap = uiState.frontBitmap.asImageBitmap(),
                                contentDescription = "촬영된 시계 정면",
                                contentScale = ContentScale.Fit,
                                modifier = Modifier.fillMaxSize()
                            )
                        }
                        uiState.result != null -> {
                            WatchDialArtwork(
                                themeKey = uiState.result.dialTheme,
                                modifier = Modifier.size(190.dp)
                            )
                        }
                        else -> {
                            Column(horizontalAlignment = Alignment.CenterHorizontally) {
                                Text("⌚", fontSize = 42.sp)
                                Spacer(modifier = Modifier.height(8.dp))
                                Text(
                                    text = "원형 가이드 안에 시계 다이얼을 맞춰 촬영하세요",
                                    color = TextSecondary,
                                    fontSize = 12.sp,
                                    textAlign = TextAlign.Center
                                )
                            }
                        }
                    }

                    ScannerViewfinderOverlay(
                        isScanning = uiState.isAnalyzing,
                        modifier = Modifier.fillMaxSize()
                    )
                }

                Spacer(modifier = Modifier.height(12.dp))

                // Primary Camera & Gallery Action Buttons
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(10.dp)
                ) {
                    Button(
                        onClick = { onLaunchCamera(PhotoTarget.FRONT) },
                        colors = ButtonDefaults.buttonColors(containerColor = BlueStrong),
                        shape = RoundedCornerShape(12.dp),
                        modifier = Modifier
                            .weight(1.15f)
                            .height(48.dp)
                    ) {
                        Text("📷 카메라 촬영", color = Color.White, fontWeight = FontWeight.ExtraBold, fontSize = 14.sp)
                    }
                    OutlinedButton(
                        onClick = { onLaunchGallery(PhotoTarget.FRONT) },
                        border = BorderStroke(1.dp, NavyBorder),
                        shape = RoundedCornerShape(12.dp),
                        modifier = Modifier
                            .weight(1f)
                            .height(48.dp)
                    ) {
                        Text("🖼️ 앨범/캡처", color = TextPrimary, fontWeight = FontWeight.Bold, fontSize = 14.sp)
                    }
                }

                Spacer(modifier = Modifier.height(14.dp))
                HorizontalDivider(color = NavyBorder)
                Spacer(modifier = Modifier.height(12.dp))

                // Extra Authenticity Slots (Caseback Movement + Warranty Card)
                Text(
                    text = "🛡️ 가품 감별 정확도 높이기 (선택 추가)",
                    color = EmeraldOk,
                    fontSize = 12.sp,
                    fontWeight = FontWeight.Bold
                )
                Text(
                    text = "뒷면 무브먼트·각인 사진을 함께 넣으면 복제 가품을 더 정확히 잡아냅니다",
                    color = TextSecondary,
                    fontSize = 11.sp
                )
                Spacer(modifier = Modifier.height(8.dp))

                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    ExtraPhotoSlotCard(
                        title = "② 뒷면 무브먼트",
                        icon = "⚙️",
                        bitmap = uiState.backBitmap,
                        onCamera = { onLaunchCamera(PhotoTarget.BACK) },
                        onGallery = { onLaunchGallery(PhotoTarget.BACK) },
                        onClear = { onClearExtra(true) },
                        modifier = Modifier.weight(1f)
                    )
                    ExtraPhotoSlotCard(
                        title = "③ 보증서/시리얼",
                        icon = "🪪",
                        bitmap = uiState.certBitmap,
                        onCamera = { onLaunchCamera(PhotoTarget.CERT) },
                        onGallery = { onLaunchGallery(PhotoTarget.CERT) },
                        onClear = { onClearExtra(false) },
                        modifier = Modifier.weight(1f)
                    )
                }

                Spacer(modifier = Modifier.height(12.dp))

                // Quick Sample Watch Test Chips
                Text(
                    text = "⚡ 원클릭 샘플 스캔 체험 (정품 & 가품 적발)",
                    color = TextSecondary,
                    fontSize = 11.sp,
                    fontWeight = FontWeight.SemiBold
                )
                Spacer(modifier = Modifier.height(6.dp))

                Row(
                    modifier = Modifier.horizontalScroll(rememberScrollState()),
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    SampleChip("🚨 가품(짝퉁) 적발 테스트", isDanger = true) { onRunPreset("fake-prx-demo") }
                    SampleChip("티쏘 PRX 80") { onRunPreset("tissot-prx-80") }
                    SampleChip("해밀턴 머피 38") { onRunPreset("hamilton-murph-38") }
                    SampleChip("세이코 세이토나") { onRunPreset("seiko-seitona") }
                    SampleChip("세이코 5 GMT") { onRunPreset("seiko-5-gmt") }
                    SampleChip("지샥 풀메탈") { onRunPreset("gshock-gmb2100") }
                    SampleChip("시티즌 츠요사") { onRunPreset("citizen-tsuyosa") }
                }
            }
        }

        // 2. Loading State
        if (uiState.isAnalyzing) {
            Card(
                colors = CardDefaults.cardColors(containerColor = NavyCard),
                border = BorderStroke(1.dp, CyanAccent.copy(alpha = 0.5f)),
                shape = RoundedCornerShape(18.dp),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(28.dp),
                    horizontalAlignment = Alignment.CenterHorizontally
                ) {
                    CircularProgressIndicator(color = CyanAccent)
                    Spacer(modifier = Modifier.height(14.dp))
                    Text(
                        text = "AI가 가품 징후와 국내 시장 시세를 분석 중입니다...",
                        color = TextPrimary,
                        fontWeight = FontWeight.Bold,
                        fontSize = 14.sp
                    )
                    Text(
                        text = "다이얼 로고 비율 · 날짜창 정렬 · 무브먼트 규격 대조 중",
                        color = TextSecondary,
                        fontSize = 12.sp
                    )
                }
            }
        }

        // 3. Appraisal Result Cards (Authenticity Verdict + Market Price)
        val res = uiState.result
        if (!uiState.isAnalyzing && res != null) {
            WatchIdentityHeaderCard(
                result = res,
                imageSizeKb = uiState.imageSizeKb,
                onReAnalyze = onReAnalyze
            )
            AuthenticityReportCard(result = res)
            MarketPriceReportCard(
                uiState = uiState,
                result = res,
                onToggleBox = onToggleBox,
                onSelectGrade = onSelectGrade,
                onShareResult = onShareResult
            )
        }
    }
}

@Composable
private fun ExtraPhotoSlotCard(
    title: String,
    icon: String,
    bitmap: Bitmap?,
    onCamera: () -> Unit,
    onGallery: () -> Unit,
    onClear: () -> Unit,
    modifier: Modifier = Modifier,
) {
    Surface(
        shape = RoundedCornerShape(12.dp),
        color = NavySoft,
        border = BorderStroke(1.dp, if (bitmap != null) EmeraldOk else NavyBorder),
        modifier = modifier
    ) {
        Column(modifier = Modifier.padding(10.dp)) {
            Row(
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.SpaceBetween,
                modifier = Modifier.fillMaxWidth()
            ) {
                Row(verticalAlignment = Alignment.CenterVertically, modifier = Modifier.weight(1f)) {
                    if (bitmap != null) {
                        Image(
                            bitmap = bitmap.asImageBitmap(),
                            contentDescription = title,
                            contentScale = ContentScale.Crop,
                            modifier = Modifier
                                .size(28.dp)
                                .clip(RoundedCornerShape(6.dp))
                        )
                    } else {
                        Text(icon, fontSize = 16.sp)
                    }
                    Spacer(modifier = Modifier.width(6.dp))
                    Text(
                        text = title,
                        color = TextPrimary,
                        fontSize = 11.sp,
                        fontWeight = FontWeight.Bold,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis
                    )
                }
                if (bitmap != null) {
                    Text(
                        text = "✕",
                        color = TextSecondary,
                        fontSize = 12.sp,
                        modifier = Modifier
                            .clickable { onClear() }
                            .padding(2.dp)
                    )
                }
            }
            Spacer(modifier = Modifier.height(6.dp))
            Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                Surface(
                    shape = RoundedCornerShape(6.dp),
                    color = NavyBg,
                    modifier = Modifier
                        .weight(1f)
                        .clickable { onCamera() }
                ) {
                    Text(
                        text = "📷 촬영",
                        color = CyanAccent,
                        fontSize = 10.sp,
                        fontWeight = FontWeight.Bold,
                        textAlign = TextAlign.Center,
                        modifier = Modifier.padding(vertical = 5.dp)
                    )
                }
                Surface(
                    shape = RoundedCornerShape(6.dp),
                    color = NavyBg,
                    modifier = Modifier
                        .weight(1f)
                        .clickable { onGallery() }
                ) {
                    Text(
                        text = "🖼️ 앨범",
                        color = TextPrimary,
                        fontSize = 10.sp,
                        fontWeight = FontWeight.Bold,
                        textAlign = TextAlign.Center,
                        modifier = Modifier.padding(vertical = 5.dp)
                    )
                }
            }
        }
    }
}

@Composable
private fun SampleChip(
    label: String,
    isDanger: Boolean = false,
    onClick: () -> Unit,
) {
    Surface(
        shape = RoundedCornerShape(999.dp),
        color = if (isDanger) RoseDanger.copy(alpha = 0.16f) else NavySoft,
        border = BorderStroke(1.dp, if (isDanger) RoseDanger.copy(alpha = 0.6f) else NavyBorder),
        modifier = Modifier.clickable { onClick() }
    ) {
        Text(
            text = label,
            color = if (isDanger) Color(0xFFFDA4AF) else TextPrimary,
            fontSize = 12.sp,
            fontWeight = FontWeight.SemiBold,
            modifier = Modifier.padding(horizontal = 12.dp, vertical = 7.dp)
        )
    }
}

@Composable
private fun WatchIdentityHeaderCard(
    result: WatchAppraisalResult,
    imageSizeKb: Int,
    onReAnalyze: () -> Unit,
) {
    Card(
        colors = CardDefaults.cardColors(containerColor = NavyCard),
        border = BorderStroke(1.dp, NavyBorder),
        shape = RoundedCornerShape(18.dp),
        modifier = Modifier.fillMaxWidth()
    ) {
        Column(modifier = Modifier.padding(16.dp)) {
            // Telemetry & Confidence Bar
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Surface(
                    shape = RoundedCornerShape(999.dp),
                    color = CyanAccent.copy(alpha = 0.14f)
                ) {
                    val kbInfo = if (imageSizeKb > 0) " · ${imageSizeKb}KB" else ""
                    Text(
                        text = "⚡ ${result.engineMode} (${result.latencyMs}ms$kbInfo)",
                        color = CyanAccent,
                        fontSize = 11.sp,
                        fontWeight = FontWeight.Bold,
                        modifier = Modifier.padding(horizontal = 10.dp, vertical = 4.dp)
                    )
                }
                Text(
                    text = "매칭률 ${result.confidence}%",
                    color = EmeraldOk,
                    fontSize = 12.sp,
                    fontWeight = FontWeight.Bold
                )
            }

            Spacer(modifier = Modifier.height(10.dp))
            Text(text = result.brand, color = CyanAccent, fontWeight = FontWeight.Bold, fontSize = 13.sp)
            Text(text = result.modelName, color = TextPrimary, fontWeight = FontWeight.ExtraBold, fontSize = 20.sp)
            Text(
                text = "Ref. ${result.refNumber}",
                color = TextSecondary,
                fontSize = 12.sp,
                fontFamily = FontFamily.Monospace
            )

            Spacer(modifier = Modifier.height(12.dp))
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                SpecMiniBox("구동방식", result.movement, Modifier.weight(1f))
                SpecMiniBox("케이스", "${result.caseMm}mm", Modifier.weight(1f))
                SpecMiniBox("방수", result.waterResist, Modifier.weight(1f))
                SpecMiniBox("글래스", result.crystal.take(6), Modifier.weight(1f))
            }

            Spacer(modifier = Modifier.height(10.dp))
            Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.End) {
                TextButton(onClick = onReAnalyze) {
                    Text("🔄 다시 판독하기", color = CyanAccent, fontSize = 12.sp, fontWeight = FontWeight.Bold)
                }
            }
        }
    }
}

@Composable
private fun SpecMiniBox(label: String, value: String, modifier: Modifier = Modifier) {
    Surface(
        shape = RoundedCornerShape(10.dp),
        color = NavySoft,
        border = BorderStroke(1.dp, NavyBorder),
        modifier = modifier
    ) {
        Column(
            modifier = Modifier.padding(vertical = 8.dp, horizontal = 6.dp),
            horizontalAlignment = Alignment.CenterHorizontally
        ) {
            Text(text = label, color = TextSecondary, fontSize = 10.sp)
            Text(
                text = value,
                color = TextPrimary,
                fontSize = 12.sp,
                fontWeight = FontWeight.Bold,
                maxLines = 1,
                overflow = TextOverflow.Ellipsis
            )
        }
    }
}

@Composable
private fun AuthenticityReportCard(result: WatchAppraisalResult) {
    val (accent, bgAlpha, icon, titleText) = when (result.authVerdict) {
        AuthVerdict.FAKE_SUSPECTED -> Quad(RoseDanger, 0.20f, "🚨", "가품(짝퉁) 강력 의심 — 거래 주의!")
        AuthVerdict.NEEDS_CHECK -> Quad(AmberWarn, 0.16f, "🟡", "추가 정밀 확인 권장 (뒷면·시리얼 대조)")
        AuthVerdict.AUTHENTIC_LIKELY -> Quad(EmeraldOk, 0.14f, "🟢", "정품 가능성 높음 (외관·구조 일치)")
    }

    Card(
        colors = CardDefaults.cardColors(containerColor = NavyCard),
        border = BorderStroke(1.5.dp, accent.copy(alpha = 0.7f)),
        shape = RoundedCornerShape(18.dp),
        modifier = Modifier.fillMaxWidth()
    ) {
        Column(
            modifier = Modifier
                .background(accent.copy(alpha = bgAlpha * 0.5f))
                .padding(16.dp),
            verticalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Row(modifier = Modifier.weight(1f), verticalAlignment = Alignment.Top) {
                    Text(text = icon, fontSize = 22.sp)
                    Spacer(modifier = Modifier.width(8.dp))
                    Column {
                        Text(
                            text = titleText,
                            color = accent,
                            fontWeight = FontWeight.ExtraBold,
                            fontSize = 15.sp
                        )
                        Spacer(modifier = Modifier.height(2.dp))
                        Text(
                            text = result.authHeadline,
                            color = TextPrimary,
                            fontSize = 12.sp,
                            lineHeight = 17.sp
                        )
                    }
                }
                Spacer(modifier = Modifier.width(8.dp))
                Surface(
                    shape = RoundedCornerShape(12.dp),
                    color = NavyBg,
                    border = BorderStroke(1.dp, accent.copy(alpha = 0.5f))
                ) {
                    Column(
                        modifier = Modifier.padding(horizontal = 12.dp, vertical = 8.dp),
                        horizontalAlignment = Alignment.CenterHorizontally
                    ) {
                        Text("정품 일치도", color = TextSecondary, fontSize = 10.sp)
                        Text(
                            text = "${result.authScore}%",
                            color = accent,
                            fontWeight = FontWeight.ExtraBold,
                            fontSize = 18.sp
                        )
                    }
                }
            }

            // 4-Part Inspection Items
            Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                result.authChecks.forEach { chk ->
                    AuthCheckRow(chk)
                }
            }

            // Model-Specific Counterfeit Spotting Tips
            if (result.authTips.isNotEmpty()) {
                Surface(
                    shape = RoundedCornerShape(12.dp),
                    color = NavyBg.copy(alpha = 0.75f),
                    border = BorderStroke(1.dp, NavyBorder)
                ) {
                    Column(modifier = Modifier.padding(12.dp)) {
                        Text(
                            text = "🔎 이 모델 필수 가품 구별 포인트",
                            color = CyanAccent,
                            fontWeight = FontWeight.Bold,
                            fontSize = 12.sp
                        )
                        Spacer(modifier = Modifier.height(6.dp))
                        result.authTips.forEach { tip ->
                            Text(
                                text = "• $tip",
                                color = Color(0xFFCBD5E1),
                                fontSize = 11.5.sp,
                                lineHeight = 16.sp,
                                modifier = Modifier.padding(bottom = 4.dp)
                            )
                        }
                    }
                }
            }

            Text(
                text = "* 사진 기반 AI 1차 진위 스크리닝 결과이며, 실거래 시 시리얼 번호 조회 또는 공식 감정원 검수를 권장합니다.",
                color = TextSecondary,
                fontSize = 10.sp
            )
        }
    }
}

@Composable
private fun AuthCheckRow(item: AuthCheckItem) {
    val (badgeColor, badgeText) = when (item.status) {
        CheckStatus.PASS -> EmeraldOk to "정상일치"
        CheckStatus.WARN -> AmberWarn to "추가확인"
        CheckStatus.FAIL -> RoseDanger to "가품징후"
    }
    Surface(
        shape = RoundedCornerShape(10.dp),
        color = NavyBg.copy(alpha = 0.7f),
        border = BorderStroke(1.dp, NavyBorder)
    ) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .padding(10.dp)
        ) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text(text = item.part, color = TextPrimary, fontWeight = FontWeight.Bold, fontSize = 12.5.sp)
                Surface(
                    shape = RoundedCornerShape(999.dp),
                    color = badgeColor.copy(alpha = 0.18f)
                ) {
                    Text(
                        text = badgeText,
                        color = badgeColor,
                        fontSize = 10.5.sp,
                        fontWeight = FontWeight.ExtraBold,
                        modifier = Modifier.padding(horizontal = 8.dp, vertical = 2.dp)
                    )
                }
            }
            Spacer(modifier = Modifier.height(3.dp))
            Text(text = item.detail, color = TextSecondary, fontSize = 11.5.sp, lineHeight = 16.sp)
        }
    }
}

@Composable
private fun MarketPriceReportCard(
    uiState: MainUiState,
    result: WatchAppraisalResult,
    onToggleBox: (Boolean) -> Unit,
    onSelectGrade: (String) -> Unit,
    onShareResult: () -> Unit,
) {
    val isFake = result.authVerdict == AuthVerdict.FAKE_SUSPECTED
    val adjustedPrice = uiState.calculateAdjustedUsedPrice()
    val quickPrice = uiState.calculateQuickSalePrice()
    val discountPct = uiState.calculateRetailDiscountPct()

    Card(
        colors = CardDefaults.cardColors(containerColor = NavyCard),
        border = BorderStroke(1.dp, NavyBorder),
        shape = RoundedCornerShape(18.dp),
        modifier = Modifier.fillMaxWidth()
    ) {
        Column(
            modifier = Modifier.padding(16.dp),
            verticalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            Text(
                text = "💰 시장 가격 리포트 (신품 정가 vs 중고 시세)",
                color = TextPrimary,
                fontWeight = FontWeight.ExtraBold,
                fontSize = 16.sp
            )

            // Retail vs Market Used Price Box
            Surface(
                shape = RoundedCornerShape(14.dp),
                color = Color(0xFF0E172B),
                border = BorderStroke(1.dp, Color(0xFF2D4475))
            ) {
                Column(modifier = Modifier.padding(14.dp)) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Column {
                            Text("백화점/공식 신품 정가", color = TextSecondary, fontSize = 11.sp)
                            Text(
                                text = formatKrw(result.retailPrice),
                                color = Color(0xFFCBD5E1),
                                fontWeight = FontWeight.Bold,
                                fontSize = 16.sp,
                                textDecoration = TextDecoration.LineThrough
                            )
                        }
                        if (!isFake) {
                            Surface(
                                shape = RoundedCornerShape(999.dp),
                                color = EmeraldOk.copy(alpha = 0.16f)
                            ) {
                                Text(
                                    text = "정가 대비 -${discountPct}%",
                                    color = EmeraldOk,
                                    fontWeight = FontWeight.ExtraBold,
                                    fontSize = 11.sp,
                                    modifier = Modifier.padding(horizontal = 10.dp, vertical = 4.dp)
                                )
                            }
                        }
                    }

                    Spacer(modifier = Modifier.height(10.dp))
                    HorizontalDivider(color = NavyBorder)
                    Spacer(modifier = Modifier.height(10.dp))

                    Text(
                        text = if (isFake) "가품 판정 시 중고 거래 가치" else "내 시계 맞춤 중고 시장 적정가",
                        color = CyanAccent,
                        fontSize = 12.sp,
                        fontWeight = FontWeight.Bold
                    )
                    Text(
                        text = if (isFake) "거래 불가 (0원)" else formatKrw(adjustedPrice),
                        color = if (isFake) RoseDanger else CyanAccent,
                        fontWeight = FontWeight.ExtraBold,
                        fontSize = 26.sp
                    )
                    Text(
                        text = if (isFake) {
                            "참고: 정품 기준 중고 평균가는 ${formatKrw(result.usedAvg)} 입니다"
                        } else {
                            "⚡ 빠른 급처 추천가: ${formatKrw(quickPrice)}"
                        },
                        color = if (isFake) TextSecondary else EmeraldOk,
                        fontSize = 12.sp,
                        fontWeight = FontWeight.SemiBold
                    )
                }
            }

            // Min - Avg - Max Market Range
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween
            ) {
                Text("최저 ${formatManwon(result.usedMin)}", color = TextSecondary, fontSize = 11.5.sp)
                Text("A급 풀셋 평균 ${formatManwon(result.usedAvg)}", color = TextPrimary, fontWeight = FontWeight.Bold, fontSize = 11.5.sp)
                Text("극미품 ${formatManwon(result.usedMax)}", color = TextSecondary, fontSize = 11.5.sp)
            }
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .height(8.dp)
                    .clip(RoundedCornerShape(999.dp))
                    .background(Brush.horizontalGradient(listOf(EmeraldOk, CyanAccent, AmberWarn)))
            )

            // Interactive Box & Condition Price Adjuster
            if (!isFake) {
                Surface(
                    shape = RoundedCornerShape(12.dp),
                    color = NavyBg.copy(alpha = 0.65f),
                    border = BorderStroke(1.dp, NavyBorder)
                ) {
                    Column(
                        modifier = Modifier.padding(12.dp),
                        verticalArrangement = Arrangement.spacedBy(10.dp)
                    ) {
                        Text("구성품 및 상태별 실시간 시세 보정", color = TextSecondary, fontSize = 11.5.sp, fontWeight = FontWeight.Bold)
                        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                            SelectableOptionButton(
                                text = "📦 풀셋 (박스+보증서)",
                                selected = uiState.hasFullBox,
                                onClick = { onToggleBox(true) },
                                modifier = Modifier.weight(1f)
                            )
                            SelectableOptionButton(
                                text = "⌚ 시계 단품 (-10%)",
                                selected = !uiState.hasFullBox,
                                onClick = { onToggleBox(false) },
                                modifier = Modifier.weight(1f)
                            )
                        }
                        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                            listOf("S급 (+8%)" to "S급", "A급 (기준)" to "A급", "B급 (-14%)" to "B급").forEach { (label, grade) ->
                                SelectableOptionButton(
                                    text = label,
                                    selected = uiState.conditionGrade == grade,
                                    onClick = { onSelectGrade(grade) },
                                    modifier = Modifier.weight(1f)
                                )
                            }
                        }
                    }
                }
            }

            // Watch Commentary
            Text(
                text = result.summary,
                color = Color(0xFFCBD5E1),
                fontSize = 12.5.sp,
                lineHeight = 18.sp
            )

            // Share Result Button
            Button(
                onClick = onShareResult,
                enabled = !isFake,
                colors = ButtonDefaults.buttonColors(
                    containerColor = CyanAccent,
                    contentColor = NavyBg,
                    disabledContainerColor = NavySoft,
                    disabledContentColor = TextSecondary
                ),
                shape = RoundedCornerShape(12.dp),
                modifier = Modifier
                    .fillMaxWidth()
                    .height(48.dp)
            ) {
                Text(
                    text = if (isFake) "🚫 가품 의심 시계는 판매글 공유 불가" else "📤 감정 리포트 & 중고 판매글 공유하기",
                    fontWeight = FontWeight.ExtraBold,
                    fontSize = 14.sp
                )
            }
        }
    }
}

@Composable
private fun SelectableOptionButton(
    text: String,
    selected: Boolean,
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
) {
    Surface(
        shape = RoundedCornerShape(9.dp),
        color = if (selected) CyanAccent.copy(alpha = 0.20f) else NavyCard,
        border = BorderStroke(1.dp, if (selected) CyanAccent else NavyBorder),
        modifier = modifier.clickable { onClick() }
    ) {
        Text(
            text = text,
            color = if (selected) Color.White else TextSecondary,
            fontSize = 11.sp,
            fontWeight = FontWeight.Bold,
            textAlign = TextAlign.Center,
            modifier = Modifier.padding(vertical = 8.dp, horizontal = 4.dp)
        )
    }
}

@Composable
private fun CatalogScreenTab(
    catalog: List<WatchCatalogEntry>,
    onSimulateWatch: (String) -> Unit,
) {
    Column(
        modifier = Modifier
            .fillMaxSize()
            .verticalScroll(rememberScrollState())
            .padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        Text(
            text = "📖 한국 인기 시계 시세 & 짝퉁 구별 도감",
            color = TextPrimary,
            fontWeight = FontWeight.ExtraBold,
            fontSize = 18.sp
        )
        Text(
            text = "중고 거래가 가장 활발한 대표 모델들의 공식 정가·중고 평균 시세 및 필수 가품 구별 포인트입니다.",
            color = TextSecondary,
            fontSize = 12.5.sp
        )

        catalog.forEach { item ->
            val retention = ((item.usedAvg.toDouble() / item.retailPrice) * 100).toInt()
            Card(
                colors = CardDefaults.cardColors(containerColor = NavyCard),
                border = BorderStroke(1.dp, NavyBorder),
                shape = RoundedCornerShape(16.dp),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(modifier = Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Box(
                            modifier = Modifier
                                .size(68.dp)
                                .clip(RoundedCornerShape(12.dp))
                                .background(NavyBg),
                            contentAlignment = Alignment.Center
                        ) {
                            WatchDialArtwork(themeKey = item.dialTheme, modifier = Modifier.size(62.dp))
                        }
                        Spacer(modifier = Modifier.width(12.dp))
                        Column(modifier = Modifier.weight(1f)) {
                            Text(item.brand, color = CyanAccent, fontSize = 11.5.sp, fontWeight = FontWeight.Bold)
                            Text(item.modelName, color = TextPrimary, fontSize = 15.sp, fontWeight = FontWeight.Bold)
                            Text("Ref. ${item.refNumber} · ${item.movement} · ${item.caseMm}mm", color = TextSecondary, fontSize = 11.sp)
                        }
                    }

                    Surface(
                        shape = RoundedCornerShape(10.dp),
                        color = NavyBg,
                        border = BorderStroke(1.dp, NavyBorder)
                    ) {
                        Row(
                            modifier = Modifier
                                .fillMaxWidth()
                                .padding(10.dp),
                            horizontalArrangement = Arrangement.SpaceAround
                        ) {
                            PriceColumnMini("신품 정가", "${formatManwon(item.retailPrice)}원", TextPrimary)
                            PriceColumnMini("중고 평균", "${formatManwon(item.usedAvg)}원", CyanAccent)
                            PriceColumnMini("시세 방어율", "$retention%", EmeraldOk)
                        }
                    }

                    item.authTips.take(2).forEach { tip ->
                        Text("🛡️ $tip", color = Color(0xFFCBD5E1), fontSize = 11.5.sp, lineHeight = 16.sp)
                    }

                    OutlinedButton(
                        onClick = { onSimulateWatch(item.id) },
                        border = BorderStroke(1.dp, CyanAccent.copy(alpha = 0.5f)),
                        shape = RoundedCornerShape(10.dp),
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Text("이 모델 상태별 시세·진위 계산해보기", color = CyanAccent, fontSize = 12.sp, fontWeight = FontWeight.Bold)
                    }
                }
            }
        }
    }
}

@Composable
private fun PriceColumnMini(label: String, value: String, color: Color) {
    Column(horizontalAlignment = Alignment.CenterHorizontally) {
        Text(label, color = TextSecondary, fontSize = 10.5.sp)
        Text(value, color = color, fontWeight = FontWeight.ExtraBold, fontSize = 14.sp)
    }
}

@Composable
private fun HistoryScreenTab(
    history: List<ScanHistoryRecord>,
    onClearHistory: () -> Unit,
) {
    Column(
        modifier = Modifier
            .fillMaxSize()
            .verticalScroll(rememberScrollState())
            .padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Text("🕘 내 시계 판독 기록", color = TextPrimary, fontWeight = FontWeight.ExtraBold, fontSize = 18.sp)
            if (history.isNotEmpty()) {
                TextButton(onClick = onClearHistory) {
                    Text("전체 삭제", color = RoseDanger, fontSize = 12.sp)
                }
            }
        }

        if (history.isEmpty()) {
            Card(
                colors = CardDefaults.cardColors(containerColor = NavyCard),
                border = BorderStroke(1.dp, NavyBorder),
                shape = RoundedCornerShape(16.dp),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(36.dp),
                    horizontalAlignment = Alignment.CenterHorizontally
                ) {
                    Text("⌚", fontSize = 36.sp)
                    Spacer(modifier = Modifier.height(10.dp))
                    Text("아직 판독한 시계 기록이 없습니다", color = TextPrimary, fontWeight = FontWeight.Bold)
                    Text("시계를 촬영하거나 샘플 모델을 눌러 테스트해보세요.", color = TextSecondary, fontSize = 12.sp)
                }
            }
        } else {
            history.forEach { rec ->
                val isFake = rec.authVerdict == AuthVerdict.FAKE_SUSPECTED
                Card(
                    colors = CardDefaults.cardColors(containerColor = NavyCard),
                    border = BorderStroke(1.dp, if (isFake) RoseDanger.copy(alpha = 0.6f) else NavyBorder),
                    shape = RoundedCornerShape(14.dp),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Row(
                        modifier = Modifier.padding(12.dp),
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Box(
                            modifier = Modifier
                                .size(54.dp)
                                .clip(RoundedCornerShape(10.dp))
                                .background(NavyBg),
                            contentAlignment = Alignment.Center
                        ) {
                            WatchDialArtwork(themeKey = rec.dialTheme, modifier = Modifier.size(48.dp))
                        }
                        Spacer(modifier = Modifier.width(12.dp))
                        Column(modifier = Modifier.weight(1f)) {
                            Text("${rec.brand} · ${rec.timestamp}", color = TextSecondary, fontSize = 11.sp)
                            Text(rec.modelName, color = TextPrimary, fontWeight = FontWeight.Bold, fontSize = 14.sp)
                            val priceStr = if (isFake) "가품 의심 (거래 불가)" else "중고 적정가 ${formatKrw(rec.estimatedUsedPrice)}"
                            Text(
                                text = priceStr,
                                color = if (isFake) RoseDanger else CyanAccent,
                                fontWeight = FontWeight.ExtraBold,
                                fontSize = 13.sp
                            )
                        }
                        Surface(
                            shape = RoundedCornerShape(8.dp),
                            color = (if (isFake) RoseDanger else EmeraldOk).copy(alpha = 0.16f)
                        ) {
                            Text(
                                text = "일치 ${rec.authScore}%",
                                color = if (isFake) RoseDanger else EmeraldOk,
                                fontSize = 11.sp,
                                fontWeight = FontWeight.Bold,
                                modifier = Modifier.padding(horizontal = 8.dp, vertical = 4.dp)
                            )
                        }
                    }
                }
            }
        }
    }
}

@Composable
private fun ApiKeySettingDialog(
    currentKey: String,
    onDismiss: () -> Unit,
    onSave: (String) -> Unit,
) {
    var text by remember { mutableStateOf(currentKey) }
    AlertDialog(
        onDismissRequest = onDismiss,
        containerColor = NavyCard,
        title = {
            Text("🔑 Gemini 4 비전 AI 키 설정", color = TextPrimary, fontWeight = FontWeight.ExtraBold, fontSize = 17.sp)
        },
        text = {
            Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
                Text(
                    text = "Google AI Studio의 Gemini API 키를 입력하면 gemini-4-hydrogen 멀티모달 모델이 실제 촬영한 모든 시계의 브랜드·시장 시세·가품 징후를 정밀 분석합니다.",
                    color = TextSecondary,
                    fontSize = 12.5.sp,
                    lineHeight = 18.sp
                )
                OutlinedTextField(
                    value = text,
                    onValueChange = { text = it },
                    placeholder = { Text("AIzaSy...", color = TextSecondary) },
                    singleLine = true,
                    visualTransformation = PasswordVisualTransformation(),
                    modifier = Modifier.fillMaxWidth()
                )
            }
        },
        confirmButton = {
            Button(
                onClick = { onSave(text) },
                colors = ButtonDefaults.buttonColors(containerColor = CyanAccent, contentColor = NavyBg)
            ) {
                Text("저장", fontWeight = FontWeight.Bold)
            }
        },
        dismissButton = {
            TextButton(onClick = { onSave("") }) {
                Text("키 삭제 (데모)", color = TextSecondary)
            }
        }
    )
}

private data class Quad<A, B, C, D>(val first: A, val second: B, val third: C, val fourth: D)

private fun decodeBitmapWithOrientation(context: Context, uri: Uri): Bitmap? {
    return try {
        val rawBitmap = context.contentResolver.openInputStream(uri)?.use { stream ->
            BitmapFactory.decodeStream(stream)
        } ?: return null

        val rotation = context.contentResolver.openInputStream(uri)?.use { stream ->
            val exif = ExifInterface(stream)
            when (exif.getAttributeInt(ExifInterface.TAG_ORIENTATION, ExifInterface.ORIENTATION_NORMAL)) {
                ExifInterface.ORIENTATION_ROTATE_90 -> 90f
                ExifInterface.ORIENTATION_ROTATE_180 -> 180f
                ExifInterface.ORIENTATION_ROTATE_270 -> 270f
                else -> 0f
            }
        } ?: 0f

        if (rotation != 0f) {
            val matrix = Matrix().apply { postRotate(rotation) }
            Bitmap.createBitmap(rawBitmap, 0, 0, rawBitmap.width, rawBitmap.height, matrix, true)
        } else {
            rawBitmap
        }
    } catch (_: Exception) {
        null
    }
}

private fun shareAppraisalReport(context: Context, uiState: MainUiState) {
    val r = uiState.result ?: return
    val adj = uiState.calculateAdjustedUsedPrice()
    val boxStr = if (uiState.hasFullBox) "정품 풀박스(보증서 포함)" else "단품(시계 본품)"
    val report = buildString {
        appendLine("[타임스캔 AI 시계 감정 & 시세 리포트]")
        appendLine("• 모델: ${r.brand} ${r.modelName} (Ref. ${r.refNumber})")
        appendLine("• 스펙: ${r.movement} / ${r.caseMm}mm / 방수 ${r.waterResist}")
        appendLine("• AI 진위 검수: 정품 외관 일치도 ${r.authScore}%")
        appendLine("• 공식 신품 정가: ${formatKrw(r.retailPrice)}")
        appendLine("• 맞춤 중고 시장 적정가 ($boxStr · ${uiState.conditionGrade}): ${formatKrw(adj)}")
    }
    val intent = Intent(Intent.ACTION_SEND).apply {
        type = "text/plain"
        putExtra(Intent.EXTRA_SUBJECT, "${r.brand} ${r.modelName} 시세 리포트")
        putExtra(Intent.EXTRA_TEXT, report)
    }
    context.startActivity(Intent.createChooser(intent, "시계 감정 리포트 공유"))
}

@Preview(showBackground = true, widthDp = 390, heightDp = 844)
@Composable
fun TimeScanAppPreview() {
    val sampleEntry = DataRepository.catalog.first()
    val previewResult = WatchAppraisalResult(
        isWatch = true,
        brand = sampleEntry.brand,
        modelName = sampleEntry.modelName,
        refNumber = sampleEntry.refNumber,
        movement = sampleEntry.movement,
        caseMm = sampleEntry.caseMm,
        waterResist = sampleEntry.waterResist,
        crystal = sampleEntry.crystal,
        retailPrice = sampleEntry.retailPrice,
        usedAvg = sampleEntry.usedAvg,
        usedMin = sampleEntry.usedMin,
        usedMax = sampleEntry.usedMax,
        confidence = 96,
        summary = sampleEntry.summary,
        authVerdict = AuthVerdict.AUTHENTIC_LIKELY,
        authScore = 94,
        authHeadline = "✅ 정면 외관 및 다이얼 격자 비례가 정품 레퍼런스와 일치합니다.",
        authChecks = listOf(
            AuthCheckItem("다이얼 & 로고 인쇄", CheckStatus.PASS, "티쏘 정품 로고 비율 및 와플 다이얼 격자 일치"),
            AuthCheckItem("핸즈 & 날짜창 비례", CheckStatus.PASS, "3시 날짜창 정중앙 정렬 확인")
        ),
        authTips = sampleEntry.authTips,
        dialTheme = "prx-blue",
        engineMode = "Gemini 4 비전 AI",
        latencyMs = 410L
    )
    TimeScanTheme {
        TimeScanContent(
            uiState = MainUiState(result = previewResult),
            onSelectTab = {},
            onOpenApiKey = {},
            onLaunchCamera = {},
            onLaunchGallery = {},
            onClearExtra = {},
            onRunPreset = {},
            onReAnalyze = {},
            onToggleBox = {},
            onSelectGrade = {},
            onShareResult = {},
            onClearHistory = {},
            onDismissError = {}
        )
    }
}
