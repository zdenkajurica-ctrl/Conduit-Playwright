import { expect } from "@playwright/test";

class LoginPage {
    constructor(page) {
        this.page = page;
    }

    async visit() {
        await this.page.goto('https://conduit.bondaracademy.com');
        await Promise.all([
            this.page.waitForURL('**/login'),
            this.page.locator('[routerlink="/login"]').click(),
        ]);
    }

    async fillEmail(email) {
        await this.page.locator('[formcontrolname="email"]').fill(email);
    }

    async clearEmail() {
        await this.page.locator('[formcontrolname="email"]').clear();
    }

    async fillPassword(password) {
        await this.page.locator('[formcontrolname="password"]').fill(password);
    }

    async clearPassword() {
        await this.page.locator('[formcontrolname="password"]').clear();
    }

    async submitButton() {
        await this.page.locator('[class="btn btn-lg btn-primary pull-xs-right"]').click();
    }

    async disabledButton() {
        await expect(this.page.locator('button[type="submit"]')).toBeDisabled();
    }

    async errorMessage() {
        await expect(this.page.locator('[class="error-messages"]')).toHaveText('email or password is invalid');
    }

}

module.exports = { LoginPage };