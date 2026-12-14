import { Locator, Page } from '@playwright/test';

class InventoryPage {
    readonly page: Page
    readonly inventoryItems: Locator;

    constructor(page: Page) {
        this.page = page;
        this.inventoryItems = page.locator("//div[contains(@data-test, 'inventory-item-name')]");
    }

    


}

export { InventoryPage };

