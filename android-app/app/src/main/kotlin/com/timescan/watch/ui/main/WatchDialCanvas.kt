package com.timescan.watch.ui.main

import androidx.compose.animation.core.LinearEasing
import androidx.compose.animation.core.RepeatMode
import androidx.compose.animation.core.animateFloat
import androidx.compose.animation.core.infiniteRepeatable
import androidx.compose.animation.core.rememberInfiniteTransition
import androidx.compose.animation.core.tween
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.PathEffect
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.drawscope.Stroke
import kotlin.math.cos
import kotlin.math.min
import kotlin.math.sin

@Composable
fun WatchDialArtwork(
    themeKey: String,
    modifier: Modifier = Modifier,
) {
    val dialColor = when (themeKey) {
        "prx-blue" -> Color(0xFF163560)
        "prx-fake" -> Color(0xFF1E293B)
        "murph-black" -> Color(0xFF141414)
        "seiko-gmt" -> Color(0xFF0F172A)
        "seitona-panda" -> Color(0xFFF8FAFC)
        "gshock-metal" -> Color(0xFF1E293B)
        "tsuyosa-yellow" -> Color(0xFFEAB308)
        "bambino-cream" -> Color(0xFFFEF3C7)
        "mido-teal" -> Color(0xFF0F4C5C)
        else -> Color(0xFF163560)
    }
    val strapColor = when (themeKey) {
        "murph-black", "bambino-cream" -> Color(0xFF451A03)
        else -> Color(0xFF94A3B8)
    }
    val isLightDial = themeKey in listOf("seitona-panda", "tsuyosa-yellow", "bambino-cream")
    val handColor = if (isLightDial) Color(0xFF0F172A) else Color(0xFFF8FAFC)
    val accentColor = when (themeKey) {
        "prx-fake" -> Color(0xFFF43F5E)
        "seiko-gmt", "seitona-panda" -> Color(0xFFEF4444)
        "mido-teal" -> Color(0xFFF97316)
        "murph-black" -> Color(0xFFE7D3A8)
        else -> Color(0xFF38BDF8)
    }

    Canvas(modifier = modifier) {
        val cx = size.width / 2f
        val cy = size.height / 2f
        val r = min(size.width, size.height) * 0.34f

        // Watch Strap
        val strapW = r * 0.96f
        drawRoundRect(
            color = strapColor,
            topLeft = Offset(cx - strapW / 2f, cy - r * 1.42f),
            size = Size(strapW, r * 2.84f),
            cornerRadius = CornerRadius(14f, 14f)
        )

        // Crown
        drawRoundRect(
            color = Color(0xFFCBD5E1),
            topLeft = Offset(cx + r * 0.98f, cy - r * 0.14f),
            size = Size(r * 0.16f, r * 0.28f),
            cornerRadius = CornerRadius(4f, 4f)
        )

        // Bezel
        drawCircle(
            color = if (themeKey == "seitona-panda") Color(0xFF111827) else Color(0xFFCBD5E1),
            radius = r * 1.06f,
            center = Offset(cx, cy)
        )
        if (themeKey == "seiko-gmt") {
            drawArc(
                color = Color(0xFF1D4ED8),
                startAngle = 0f,
                sweepAngle = 180f,
                useCenter = false,
                topLeft = Offset(cx - r * 0.96f, cy - r * 0.96f),
                size = Size(r * 1.92f, r * 1.92f),
                style = Stroke(width = r * 0.16f)
            )
        }

        // Dial
        drawCircle(
            color = dialColor,
            radius = r * 0.88f,
            center = Offset(cx, cy)
        )

        // Panda Chronograph Subdials
        if (themeKey == "seitona-panda") {
            val subR = r * 0.22f
            drawCircle(Color(0xFF111827), subR, Offset(cx - r * 0.44f, cy))
            drawCircle(Color(0xFF111827), subR, Offset(cx + r * 0.44f, cy))
            drawCircle(Color(0xFF111827), subR, Offset(cx, cy + r * 0.44f))
        }

        // 12 Hour Indices
        for (i in 0 until 12) {
            val rad = Math.toRadians((i * 30 - 90).toDouble())
            val inner = r * 0.68f
            val outer = r * 0.80f
            drawLine(
                color = if (isLightDial) Color(0xFF334155) else Color(0xFFCBD5E1),
                start = Offset(cx + (cos(rad) * inner).toFloat(), cy + (sin(rad) * inner).toFloat()),
                end = Offset(cx + (cos(rad) * outer).toFloat(), cy + (sin(rad) * outer).toFloat()),
                strokeWidth = if (i % 3 == 0) 6f else 3.5f,
                cap = StrokeCap.Round
            )
        }

        // Date window (shifted inward on prx-fake to illustrate counterfeit movement defect)
        val dateOffset = if (themeKey == "prx-fake") r * 0.34f else r * 0.52f
        drawRoundRect(
            color = Color.White,
            topLeft = Offset(cx + dateOffset, cy - r * 0.10f),
            size = Size(r * 0.22f, r * 0.20f),
            cornerRadius = CornerRadius(4f, 4f)
        )

        // Hands
        drawLine(
            color = handColor,
            start = Offset(cx, cy),
            end = Offset(cx - r * 0.34f, cy - r * 0.28f),
            strokeWidth = 8f,
            cap = StrokeCap.Round
        )
        drawLine(
            color = handColor,
            start = Offset(cx, cy),
            end = Offset(cx + r * 0.46f, cy - r * 0.42f),
            strokeWidth = 5.5f,
            cap = StrokeCap.Round
        )
        drawLine(
            color = accentColor,
            start = Offset(cx - r * 0.12f, cy + r * 0.08f),
            end = Offset(cx + r * 0.50f, cy + r * 0.32f),
            strokeWidth = 3f,
            cap = StrokeCap.Round
        )
        drawCircle(color = accentColor, radius = 6.5f, center = Offset(cx, cy))

        // Counterfeit defect highlight circles
        if (themeKey == "prx-fake") {
            drawCircle(
                color = Color(0xFFF43F5E),
                radius = r * 0.23f,
                center = Offset(cx + dateOffset + r * 0.11f, cy),
                style = Stroke(width = 4f, pathEffect = PathEffect.dashPathEffect(floatArrayOf(10f, 7f)))
            )
        }
    }
}

@Composable
fun ScannerViewfinderOverlay(
    isScanning: Boolean,
    modifier: Modifier = Modifier,
) {
    val transition = rememberInfiniteTransition(label = "laser")
    val laserProgress by transition.animateFloat(
        initialValue = 0.08f,
        targetValue = 0.92f,
        animationSpec = infiniteRepeatable(
            animation = tween(durationMillis = 1350, easing = LinearEasing),
            repeatMode = RepeatMode.Reverse
        ),
        label = "laserY"
    )

    Box(modifier = modifier) {
        Canvas(modifier = Modifier.fillMaxSize()) {
            val pad = 28f
            val corner = 38f
            val bracketColor = Color(0xFF38BDF8).copy(alpha = 0.85f)
            val strokeW = 5f

            // 4 corner viewfinder brackets
            drawLine(bracketColor, Offset(pad, pad), Offset(pad + corner, pad), strokeW, StrokeCap.Round)
            drawLine(bracketColor, Offset(pad, pad), Offset(pad, pad + corner), strokeW, StrokeCap.Round)

            drawLine(bracketColor, Offset(size.width - pad, pad), Offset(size.width - pad - corner, pad), strokeW, StrokeCap.Round)
            drawLine(bracketColor, Offset(size.width - pad, pad), Offset(size.width - pad, pad + corner), strokeW, StrokeCap.Round)

            drawLine(bracketColor, Offset(pad, size.height - pad), Offset(pad + corner, size.height - pad), strokeW, StrokeCap.Round)
            drawLine(bracketColor, Offset(pad, size.height - pad), Offset(pad, size.height - pad - corner), strokeW, StrokeCap.Round)

            drawLine(bracketColor, Offset(size.width - pad, size.height - pad), Offset(size.width - pad - corner, size.height - pad), strokeW, StrokeCap.Round)
            drawLine(bracketColor, Offset(size.width - pad, size.height - pad), Offset(size.width - pad, size.height - pad - corner), strokeW, StrokeCap.Round)

            // Center dial guide ring
            drawCircle(
                color = Color(0xFF38BDF8).copy(alpha = 0.25f),
                radius = min(size.width, size.height) * 0.34f,
                center = Offset(size.width / 2f, size.height / 2f),
                style = Stroke(width = 2.5f, pathEffect = PathEffect.dashPathEffect(floatArrayOf(12f, 10f)))
            )

            if (isScanning) {
                val y = size.height * laserProgress
                drawLine(
                    brush = Brush.horizontalGradient(
                        listOf(Color.Transparent, Color(0xFF38BDF8), Color.White, Color(0xFF38BDF8), Color.Transparent)
                    ),
                    start = Offset(pad, y),
                    end = Offset(size.width - pad, y),
                    strokeWidth = 7f
                )
            }
        }
    }
}
