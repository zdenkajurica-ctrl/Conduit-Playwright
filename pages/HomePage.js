import { expect } from '@playwright/test';

class HomePage {
    constructor(page) {
        this.page = page;
        this.homeContainer = this.page.locator('.home-page');
        this.feedToggle = this.page.locator('.feed-toggle');
        this.articlePreviewCard = this.page.locator('.article-preview');
        this.tagList = this.page.locator('.sidebar');
        this.pageLinks = this.page.locator('.pagination .page-item');
    }

    async getGlobalFeed() {
        await expect(this.homeContainer).toBeVisible({ timeout: 10000 });
        await expect(this.feedToggle).toBeVisible({ timeout: 10000 });
        const globalFeed = this.feedToggle.getByText('Global Feed');
        await expect(globalFeed).toHaveClass('nav-link active');
    }

    async getYourFeed() {
        await expect(this.feedToggle).toBeVisible();
        const yourFeed = this.feedToggle.getByText('Your Feed');
        await yourFeed.click();
        await expect(yourFeed).toHaveClass('nav-link active');
    }

    async getTagList(tag) {
        await expect(this.tagList).toBeVisible();
        const tagsTitle = this.tagList.getByText('Popular Tags');
        await expect(tagsTitle).toBeVisible();
    }

    async articlePreview() {
        await expect(this.articlePreviewCard.first()).toBeVisible();
        const title = this.articlePreviewCard.first().locator('h1');
        await expect(title).toBeVisible();

        const description = this.articlePreviewCard.first().locator('p');
        await expect(description).toBeVisible();

        const author = this.articlePreviewCard.first().locator('.author');
        await expect(author).toBeVisible();

        const favoriteButton = this.articlePreviewCard.first().locator('.pull-xs-right');
        await expect(favoriteButton).toBeVisible();

        const tagItems = this.articlePreviewCard.first().locator('.tag-list li');
        if (await tagItems.count() > 0) {
            await expect(tagItems.first()).toBeVisible();
        }

        return this.articlePreviewCard.first();
    }

    async clickFirstArticlePreview() {
        const articleLink = this.articlePreviewCard.first().locator('a[href^="/article/"]');
        await expect(articleLink).toBeVisible();
        const href = await articleLink.getAttribute('href');
        const target = new URL(href, this.page.url()).toString();
        await this.page.goto(target);
        await this.page.locator('.banner').waitFor({ state: 'visible', timeout: 10000 });
    }

    async addArticleToFavorites() {
        const favoriteButton = this.articlePreviewCard.first().locator('.pull-xs-right');
        await expect(favoriteButton).toBeVisible();
        await favoriteButton.click();
    }

}

module.exports = { HomePage };