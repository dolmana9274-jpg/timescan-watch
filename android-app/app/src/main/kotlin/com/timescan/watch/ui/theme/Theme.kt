package com.timescan.watch.ui.theme

import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.runtime.Composable

private val HorologyDarkColorScheme = darkColorScheme(
    primary = CyanAccent,
    onPrimary = NavyBg,
    primaryContainer = primaryContainerDark,
    secondary = EmeraldOk,
    tertiary = AmberWarn,
    background = NavyBg,
    onBackground = TextPrimary,
    surface = NavyCard,
    onSurface = TextPrimary,
    surfaceVariant = NavySoft,
    onSurfaceVariant = TextSecondary,
    outline = NavyBorder,
    error = RoseDanger,
)

@Composable
fun TimeScanTheme(
    content: @Composable () -> Unit
) {
    MaterialTheme(
        colorScheme = HorologyDarkColorScheme,
        typography = Typography,
        content = content
    )
}
