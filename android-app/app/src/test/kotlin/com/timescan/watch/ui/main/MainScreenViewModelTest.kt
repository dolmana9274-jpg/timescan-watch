package com.timescan.watch.ui.main

import com.timescan.watch.data.AuthVerdict
import com.timescan.watch.data.DataRepository
import com.timescan.watch.data.WatchAppraisalResult
import junit.framework.TestCase.assertEquals
import junit.framework.TestCase.assertTrue
import org.junit.Test

class MainScreenViewModelTest {

    private fun sampleResult(verdict: AuthVerdict = AuthVerdict.AUTHENTIC_LIKELY): WatchAppraisalResult {
        val c = DataRepository.catalog.first()
        return WatchAppraisalResult(
            isWatch = true,
            brand = c.brand,
            modelName = c.modelName,
            refNumber = c.refNumber,
            movement = c.movement,
            caseMm = c.caseMm,
            waterResist = c.waterResist,
            crystal = c.crystal,
            retailPrice = 1_000_000L,
            usedAvg = 600_000L,
            usedMin = 500_000L,
            usedMax = 700_000L,
            confidence = 95,
            summary = c.summary,
            authVerdict = verdict,
            authScore = if (verdict == AuthVerdict.FAKE_SUSPECTED) 20 else 94,
            authHeadline = "검수 완료",
            authChecks = emptyList(),
            authTips = c.authTips
        )
    }

    @Test
    fun priceCalculation_adjustsByBoxAndCondition() {
        val fullSetA = MainUiState(result = sampleResult(), hasFullBox = true, conditionGrade = "A급")
        assertEquals(600_000L, fullSetA.calculateAdjustedUsedPrice())

        val watchOnlyB = MainUiState(result = sampleResult(), hasFullBox = false, conditionGrade = "B급")
        assertTrue(watchOnlyB.calculateAdjustedUsedPrice() < 600_000L)
    }

    @Test
    fun priceCalculation_returnsZeroWhenFakeSuspected() {
        val fakeState = MainUiState(result = sampleResult(AuthVerdict.FAKE_SUSPECTED))
        assertEquals(0L, fakeState.calculateAdjustedUsedPrice())
    }
}
