import { expect } from '@playwright/test';

class ArticlePage {
    constructor(page) {
        this.page = page;
        this.titleContainer = this.page.locator('.banner h1');
        this.articleMetaHeader = this.page.locator('.banner .article-meta');
        this.articleMetaBody = this.page.locator('.container.page .article-meta');
        this.articleInfo = this.articleMetaHeader;
        this.pageContainer = this.page.locator('.container.page');
        this.articleText = this.pageContainer.locator('p');
        this.commentsContainer = this.page.locator('.card.comment-form');
    }

    async getTitle(articleData) {
        const titleLocator = this.page.locator('.banner h1');
        await expect(titleLocator).toBeVisible({ timeout: 10000 });
        await expect(titleLocator).toHaveText(articleData.title, { timeout: 10000 });
    }

    async getAuthor(articleData) {
        await expect(this.articleInfo).toBeVisible();
        const author = this.articleInfo.locator('.author');
        await expect(author).toBeVisible();
        await expect(author).toHaveText(articleData.author);
    }

    async editArticleFromHeader() {
        const editArticleButton = this.page.getByText('Edit Article').first();
        await expect(editArticleButton).toBeVisible({ timeout: 10000 });
        await Promise.all([
            this.page.waitForURL('**/editor**', { timeout: 15000 }),
            editArticleButton.click(),
        ]);
        await expect(this.page.locator('[formcontrolname="title"]')).toBeVisible({ timeout: 10000 });
        await expect(this.page.locator('[formcontrolname="description"]')).toBeVisible({ timeout: 10000 });
        await expect(this.page.locator('[formcontrolname="body"]')).toBeVisible({ timeout: 10000 });
        await expect(this.page.locator('[placeholder="Enter tags"]')).toBeVisible({ timeout: 10000 });
    }

    async editArticleFromBody() {
        const editArticleButton = this.page.getByText('Edit Article').last();
        await expect(editArticleButton).toBeVisible({ timeout: 10000 });
        await Promise.all([
            this.page.waitForURL('**/editor**', { timeout: 15000 }),
            editArticleButton.click(),
        ]);
        await expect(this.page.locator('[formcontrolname="title"]')).toBeVisible({ timeout: 10000 });
        await expect(this.page.locator('[formcontrolname="description"]')).toBeVisible({ timeout: 10000 });
        await expect(this.page.locator('[formcontrolname="body"]')).toBeVisible({ timeout: 10000 });
        await expect(this.page.locator('[placeholder="Enter tags"]')).toBeVisible({ timeout: 10000 });
    }

    async deleteArticleFromHeader() {
        const deleteArticleButton = this.page.getByText('Delete Article').first();
        await expect(deleteArticleButton).toBeVisible({ timeout: 10000 });
        await deleteArticleButton.click();
    }

    async deleteArticleFromBody() {
        const deleteArticleButton = this.page.getByText('Delete Article').last();
        await expect(deleteArticleButton).toBeVisible({ timeout: 10000 });
        await deleteArticleButton.click();
    }

    async getArticleTags(articleData) {
        const tagList = this.pageContainer.locator('ul[class="tag-list"]');
        await expect(tagList).toBeVisible();
        await expect(tagList).toHaveText(articleData.tags);
    }

    async getArticleBody(articleData) {
        const bodyLocator = this.articleText.first();
        await expect(bodyLocator).toBeVisible();
        const actualBody = await bodyLocator.textContent();
        const normalize = (text) => text?.replace(/\s+/g, ' ').trim();
        await expect(normalize(actualBody)).toContain(normalize(articleData.body));
    }

    async getComments(articleData) {
        await expect(this.commentsContainer).toBeVisible();
        const comments = this.commentsContainer.locator('p');
        await expect(comments).toBeVisible();
        await expect(comments).toHaveText(articleData.comments);
    }

    async postComment(commentData) {
        const commentForm = this.commentsContainer.locator('[placeholder="Write a comment..."]');
        await expect(commentForm).toBeVisible();
        await commentForm.fill('[formcontrolname="comment"]', commentData.comment);
        await commentForm.getByText('Post Comment').click();
    }

}

module.exports = { ArticlePage };