
import { test, expect } from '../fixtures/flight.fixture';

test.describe('Flight Search Scenarios', () => {

    test('FLT-001: Verify flight search page loads', async ({ flightSearchPage }) => {
        await flightSearchPage.navigate();

        await expect(flightSearchPage.page).toHaveURL(/flight-booking-scenarios/);
        await expect(flightSearchPage.fromCity).toBeVisible();
        await expect(flightSearchPage.toCity).toBeVisible();
        await expect(flightSearchPage.searchButton).toBeVisible();
    });

    test('FLT-002: Verify default passenger count', async ({ flightSearchPage }) => {
        await flightSearchPage.navigate();

        await expect(flightSearchPage.passengers).toHaveValue('1');
    });

});
