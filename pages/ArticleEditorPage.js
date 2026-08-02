import { expect } from '@playwright/test';

class ArticleEditorPage {
    constructor(page) {
        this.page = page;
        this.titleInput = this.page.locator('input[formcontrolname="title"]');
        this.descriptionInput = this.page.locator('input[formcontrolname="description"]');
        this.bodyInput = this.page.locator('textarea[formcontrolname="body"]');
        this.tagsInput = this.page.locator('input[placeholder="Enter tags"]');
    }

    async visit() {
        await this.page.goto('https://conduit.bondaracademy.com/editor');
        await this.waitForEditorForm();
    }

    async waitForEditorForm() {
        if (!this.page.url().includes('/editor')) {
            await this.page.waitForURL('**/editor*', { timeout: 15000 });
        }
        await this.page.waitForLoadState('networkidle');
        await expect(this.page.locator('form')).toBeVisible({ timeout: 10000 });
        await expect(this.page.locator('input[formcontrolname="title"]')).toBeVisible({ timeout: 10000 });
        await expect(this.page.locator('input[formcontrolname="description"]')).toBeVisible({ timeout: 10000 });
        await expect(this.page.locator('textarea[formcontrolname="body"]')).toBeVisible({ timeout: 10000 });
        await expect(this.page.locator('input[placeholder="Enter tags"]')).toBeVisible({ timeout: 10000 });
    }

    async setFieldValue(locator, value) {
        await expect(locator).toBeVisible({ timeout: 10000 });
        await expect(locator).toBeEditable({ timeout: 10000 });
        await expect(locator).toBeEnabled({ timeout: 10000 });
        await locator.click({ timeout: 10000 });
        await locator.fill('');
        await locator.fill(value);
        const handle = await locator.elementHandle();
        if (handle) {
            await handle.evaluate((input, value) => {
                input.focus();
                input.value = value;
                input.dispatchEvent(new Event('input', { bubbles: true, cancelable: true }));
                input.dispatchEvent(new Event('change', { bubbles: true, cancelable: true }));
                input.dispatchEvent(new Event('blur', { bubbles: true, cancelable: true }));
            }, value);
        }
        await this.page.waitForTimeout(250);
        await expect(locator).toHaveValue(value, { timeout: 10000 });
    }

    async fillTitle(title) {
        await this.waitForEditorForm();
        await this.setFieldValue(this.titleInput, title);
    }

    async fillDescription(description) {
        await this.setFieldValue(this.descriptionInput, description);
    }

    async fillBody(body) {
        await this.setFieldValue(this.bodyInput, body);
    }

    async fillTags(tags) {
        await this.setFieldValue(this.tagsInput, tags);
    }

    async submitButton() {
        const publishButton = this.page.getByText('Publish Article', { exact: true });
        await expect(publishButton).toBeVisible({ timeout: 10000 });
        await expect(publishButton).toBeEnabled({ timeout: 10000 });

        const formValues = await this.page.evaluate(() => {
            const title = document.querySelector('[formcontrolname="title"]')?.value;
            const description = document.querySelector('[formcontrolname="description"]')?.value;
            const body = document.querySelector('[formcontrolname="body"]')?.value;
            const tags = document.querySelector('[placeholder="Enter tags"]')?.value;
            return { title, description, body, tags };
        });
        // keeping this value for traceability if test stops before request, but not logging by default

        const requestPromise = this.page.waitForRequest(request => {
            return request.url().includes('/api/articles') && (request.method() === 'POST' || request.method() === 'PUT');
        }, { timeout: 15000 });

        const responsePromise = this.page.waitForResponse(response => {
            return response.url().includes('/api/articles') && (response.status() === 200 || response.status() === 201 || response.status() === 422);
        }, { timeout: 15000 });

        await Promise.all([
            publishButton.click(),
            requestPromise,
            responsePromise,
        ]);

        const request = await requestPromise;
        console.log('submit request method:', request.method(), 'url:', request.url());
        console.log('submit request data:', request.postData());
        const response = await responsePromise;
        console.log('submit response status:', response.status());
        console.log('submit response body:', await response.text());

        await Promise.any([
            this.page.waitForURL('**/article/**', { timeout: 15000 }),
            this.page.locator('ul.error-messages').waitFor({ state: 'visible', timeout: 15000 }),
            this.page.getByText('title must be unique', { exact: true }).waitFor({ state: 'visible', timeout: 15000 })
        ]);
    }

    async errorMessage() {
        await Promise.any([
            this.page.locator('ul.error-messages').waitFor({ state: 'visible', timeout: 30000 }),
            this.page.getByText('title must be unique', { exact: true }).waitFor({ state: 'visible', timeout: 10000 })
        ]);
    }

}

module.exports = { ArticleEditorPage };