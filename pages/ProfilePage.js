import { expect } from '@playwright/test';

class ProfilePage {
    constructor(page, expectedUser) {
        this.page = page;
        this.expectedUser = expectedUser;
        this.profileContainer = page.locator('.user-info');
    }

    async getImage() {
        await expect(this.profileContainer).toBeVisible({ timeout: 10000 });
        const image = this.profileContainer.locator('img');
        await expect(image).toBeVisible({ timeout: 10000 });
        await expect(image).toHaveAttribute('src', this.expectedUser.image);
    }

    async getUsername() {
        const userHeading = this.profileContainer.locator('h4');
        const headingText = await userHeading.textContent();
        const expectedName = this.expectedUser && (this.expectedUser.username || this.expectedUser.email);
        if (expectedName) {
            if (!headingText.includes(this.expectedUser.username) && !headingText.includes(this.expectedUser.email)) {
                await expect(userHeading).toHaveText(this.expectedUser.username);
            }
        } else {
            await expect(userHeading).toBeVisible();
        }
    }

    async getBio() {
        const bio = this.profileContainer.locator('p');
        await expect(bio).toHaveText(this.expectedUser.bio);
    }

    async editProfile() {
        const editProfileSettings = this.profileContainer.locator('a');
        await editProfileSettings.click();
        await expect(this.page.getByText('Your Settings', { exact: true })).toBeVisible();
    }

    async getMyPosts() {
        await expect(this.page.getByText('My Posts', { exact: true })).toBeVisible();
    }

    async getFavoritedPosts() {
        await this.page.getByRole('link', { name: 'Favorited Posts' }).click();
        await expect(this.page.getByText('Favorited Posts', { exact: true })).toBeVisible();
    }

}

module.exports = { ProfilePage };