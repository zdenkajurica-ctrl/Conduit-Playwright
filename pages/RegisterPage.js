import { expect } from "@playwright/test";

class RegisterPage {
    constructor(page) {
        this.page = page;
    }

    async visit() {
        await this.page.goto('https://conduit.bondaracademy.com');
        await this.page.locator('[routerlink="/register"]').click();
        await expect(this.page.getByText('Sign up', { exact: true })).toBeVisible();
    }

    async fillUsername(username) {
        await this.page.locator('[formcontrolname="username"]').fill(username);
    }

    async fillEmail(email) {
        await this.page.locator('[formcontrolname="email"]').fill(email);
    }

    async fillPassword(password) {
        await this.page.locator('[formcontrolname="password"]').fill(password);
    }

    async submitButton() {
        await this.page.locator('[class="btn btn-lg btn-primary pull-xs-right"]').click();
    }
}

module.exports = { RegisterPage };