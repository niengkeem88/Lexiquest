package com.lexiquest.triviapuzzle.ui.theme

import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Typography
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.sp

val ForestPrimary = Color(0xFF0F4C3A)
val ForestPrimaryContainer = Color(0xFFD2EFE4)
val ForestOnPrimaryContainer = Color(0xFF06291F)
val AmberAccent = Color(0xFFD97706)
val AmberContainer = Color(0xFFFEF3C7)
val WarmPaper = Color(0xFFF7F7F5)
val CrispSurface = Color(0xFFFFFFFF)
val SlateBorder = Color(0xFFE2E8F0)
val InkPrimary = Color(0xFF0F172A)
val InkMuted = Color(0xFF475569)
val ErrorCrimson = Color(0xFFDC2626)
val SuccessEmerald = Color(0xFF059669)

private val LightColors = lightColorScheme(
    primary = ForestPrimary,
    onPrimary = Color.White,
    primaryContainer = ForestPrimaryContainer,
    onPrimaryContainer = ForestOnPrimaryContainer,
    secondary = AmberAccent,
    onSecondary = Color.White,
    secondaryContainer = AmberContainer,
    background = WarmPaper,
    onBackground = InkPrimary,
    surface = CrispSurface,
    onSurface = InkPrimary,
    surfaceVariant = Color(0xFFEEEEEC),
    onSurfaceVariant = InkMuted,
    outline = SlateBorder,
    error = ErrorCrimson
)

private val DarkColors = darkColorScheme(
    primary = Color(0xFF5EEAD4),
    onPrimary = Color(0xFF042F2E),
    primaryContainer = Color(0xFF134E4A),
    onPrimaryContainer = Color(0xFFCCFBF1),
    secondary = Color(0xFFFBBF24),
    onSecondary = Color(0xFF451A03),
    background = Color(0xFF0B1110),
    onBackground = Color(0xFFF1F5F9),
    surface = Color(0xFF141D1B),
    onSurface = Color(0xFFF1F5F9),
    surfaceVariant = Color(0xFF1E2927),
    onSurfaceVariant = Color(0xFF94A3B8),
    outline = Color(0xFF283633),
    error = Color(0xFFF87171)
)

private val LexiTypography = Typography(
    headlineMedium = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Bold,
        fontSize = 26.sp,
        lineHeight = 32.sp,
        letterSpacing = (-0.3).sp
    ),
    titleLarge = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.SemiBold,
        fontSize = 20.sp,
        lineHeight = 26.sp
    ),
    titleMedium = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.SemiBold,
        fontSize = 16.sp,
        lineHeight = 22.sp
    ),
    bodyLarge = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Normal,
        fontSize = 16.sp,
        lineHeight = 24.sp
    ),
    bodyMedium = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Normal,
        fontSize = 14.sp,
        lineHeight = 20.sp
    ),
    labelLarge = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.SemiBold,
        fontSize = 14.sp,
        lineHeight = 20.sp
    )
)

@Composable
fun LexiQuestTheme(
    darkTheme: Boolean = isSystemInDarkTheme(),
    content: @Composable () -> Unit
) {
    MaterialTheme(
        colorScheme = if (darkTheme) DarkColors else LightColors,
        typography = LexiTypography,
        content = content
    )
}
