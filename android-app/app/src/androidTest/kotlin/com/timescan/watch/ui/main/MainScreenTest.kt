package com.timescan.watch.ui.main

import androidx.activity.ComponentActivity
import androidx.compose.ui.test.junit4.createAndroidComposeRule
import androidx.compose.ui.test.onNodeWithText
import com.timescan.watch.ui.theme.TimeScanTheme
import org.junit.Before
import org.junit.Rule
import org.junit.Test

class MainScreenTest {

    @get:Rule
    val composeTestRule = createAndroidComposeRule<ComponentActivity>()

    @Before
    fun setup() {
        composeTestRule.setContent {
            TimeScanTheme {
                TimeScanContent(
                    uiState = MainUiState(),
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
    }

    @Test
    fun topBarAndScannerTitle_areDisplayed() {
        composeTestRule.onNodeWithText("TimeScan").assertExists()
        composeTestRule.onNodeWithText("1. 시계 촬영 또는 사진 불러오기").assertExists()
    }
}
