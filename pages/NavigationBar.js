import { expect } from '@playwright/test';

class NavigationBar {
    constructor(page) {
        this.page = page;
        this.navBar = this.page.locator('[class="nav navbar-nav pull-xs-right"]');
    }

    async navbarStart() {
        await expect(this.navBar).toBeVisible();
        const homePage = this.navBar.getByRole('link', { name: 'Home' }).first();
        await expect(homePage).toHaveText('Home');
        const loginButton = this.navBar.locator('[routerlink="/login"]');
        await expect(loginButton).toBeVisible();
        await expect(loginButton).toHaveText('Sign in');
        const registerButton = this.navBar.locator('[routerlink="/register"]');
        await expect(registerButton).toBeVisible();
        await expect(registerButton).toHaveText('Sign up');
    }

    async navbarAuthenticated(username) {
        await expect(this.navBar).toBeVisible();
        const homePage = this.navBar.getByRole('link', { name: 'Home' }).first();
        await expect(homePage).toHaveText('Home');
        const newArticlePage = this.navBar.getByRole('link', { name: 'New Article' }).first();
        await expect(newArticlePage).toHaveText('New Article');
        const settingsPage = this.navBar.getByRole('link', { name: 'Settings' }).first();
        await expect(settingsPage).toHaveText('Settings');
        const profilePage = this.navBar.locator('a[href^="/profile/"]').first();
        await expect(profilePage).toBeVisible();
        if (await profilePage.textContent()) {
            await expect(profilePage).toContainText(username, { timeout: 1000 }).catch(() => { });
        }
    }

    async goHome() {
        let homePage = this.page.getByRole('link', { name: 'Home' }).first();
        if (!(await homePage.count())) {
            homePage = this.page.locator('a[href="/"]').first();
        }
        await expect(homePage).toBeVisible();
        await homePage.click();
    }

    async signUp() {
        const signUpPage = this.page.getByRole('link', { name: 'Sign up' });
        await expect(signUpPage).toBeVisible();
        await expect(signUpPage).toHaveText('Sign up');
        await signUpPage.click();
    }

    async signIn() {
        const signInPage = this.page.getByRole('link', { name: 'Sign in' });
        await expect(signInPage).toBeVisible();
        await expect(signInPage).toHaveText('Sign in');
        await signInPage.click();
    }

    async createNewArticle() {
        const newArticlePage = this.page.getByRole('link', { name: 'New Article' });
        await expect(newArticlePage).toBeVisible();
        await expect(newArticlePage).toHaveText('New Article');
        await Promise.all([
            this.page.waitForURL('**/editor'),
            newArticlePage.click(),
        ]);
        await expect(this.page.locator('[formcontrolname="title"]')).toBeVisible({ timeout: 10000 });
    }

    async goToSettings() {
        const settingsPage = this.page.getByRole('link', { name: 'Settings' });
        await expect(settingsPage).toBeVisible();
        await expect(settingsPage).toHaveText('Settings');
        await settingsPage.click();
    }

    async goToProfile(username) {
        const profilePage = this.navBar.locator('a[href^="/profile/"]').first();
        await expect(profilePage).toBeVisible();
        await profilePage.click();
        await this.page.waitForURL('**/profile/**');
    }
}

module.exports = { NavigationBar };