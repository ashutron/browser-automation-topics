import { test as base, expect } from '@playwright/test';
import { FlightSearchPage } from '../pages/flight-search.page';

type FlightFixtures={flightSearchPage:FlightSearchPage;};

export const test = base.extend<FlightFixtures>({
    flightSearchPage: async ({ page }, use) => {
        const flightSearchPage = new FlightSearchPage(page);
        await use(flightSearchPage);
    },
});

export { expect };