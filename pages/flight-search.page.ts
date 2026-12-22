
import { Page, Locator } from '@playwright/test';

export class FlightSearchPage {
    readonly page: Page;
    readonly fromCity: Locator;
    readonly toCity: Locator;
    readonly departureDate: Locator;
    readonly passengers: Locator;
    readonly oneWay: Locator;
    readonly searchButton: Locator;
    readonly departureCount: Locator;

    constructor(page: Page) {
        this.page = page;

        this.fromCity = page.getByTestId('flight-from');
        this.toCity = page.getByTestId('flight-to');
        this.departureDate = page.getByTestId('flight-departure-date');
        this.passengers = page.getByTestId('flight-passengers');
        this.oneWay = page.getByTestId('flight-one-way');
        this.searchButton = page.getByTestId('flight-search');
        this.departureCount = page.getByTestId('flight-departure-count');
    }

    async navigate() {
        await this.page.goto('/flight-booking-scenarios');
    }

    async selectCities(from: string, to: string) {
        await this.fromCity.selectOption(from);
        await this.toCity.selectOption(to);
    }

    async enterDepartureDate(date: string) {
        await this.departureDate.fill(date);
    }

    async enterPassengers(count: string) {
        await this.passengers.fill(count);
    }

    async selectOneWayTrip() {
        await this.oneWay.check();
    }

    async searchFlights() {
        await this.searchButton.click();
    }
}
