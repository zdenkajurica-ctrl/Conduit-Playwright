import { expect } from "@playwright/test";

class SettingsPage {
    constructor(page) {
        this.page = page;
    }

    async visit() {
        await this.page.goto('https://conduit.bondaracademy.com');
        await this.page.locator('[routerlink="/settings"]').click();
        await expect(this.page.getByText('Your Settings', { exact: true })).toBeVisible();
    }

    async addImage(image) {
        await this.page.locator('[formcontrolname="image"]').fill(image);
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

    async fillBio(bio) {
        await this.page.locator('[formcontrolname="bio"]').fill(bio);
    }

    async submitButton() {
        await this.page.locator('button[type="submit"]').click();
    }

    async logoutButton() {
        await this.page.getByText('Or click here to logout.', { exact: true }).click();
    }
}

module.exports = { SettingsPage };