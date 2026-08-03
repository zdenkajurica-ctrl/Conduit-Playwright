import { test, expect } from '@playwright/test';
import { LoginPage, HomePage, NavigationBar, ArticleEditorPage, ArticlePage, ProfilePage } from '../pages/index.js';
import { userData, favoriteArticleData, commentData } from '../support/data/data-test.js';


test.describe('Favorite articles and post comments', () => {

    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.visit();
        await loginPage.fillEmail(userData.email);
        await loginPage.fillPassword(userData.password);
        await loginPage.submitButton();
    });

    test('Add an article to favorites, then remove it', async ({ page }) => {
        // const loginPage = new LoginPage(page);
        // await loginPage.visit();
        // await loginPage.fillEmail(userData.email);
        // await loginPage.fillPassword(userData.password);
        // await loginPage.submitButton();

        const navLinks = new NavigationBar(page);
        await navLinks.navbarAuthenticated(userData.username);
        const homePage = new HomePage(page);
        await homePage.getGlobalFeed();

        const articleEditor = new ArticleEditorPage(page);
        await articleEditor.visit();
        await articleEditor.fillTitle(favoriteArticleData.title);
        await articleEditor.fillDescription(favoriteArticleData.description);
        await articleEditor.fillBody(favoriteArticleData.body);
        await articleEditor.fillTags(favoriteArticleData.tags);
        await articleEditor.submitButton();

        const articlePage = new ArticlePage(page);
        await articlePage.getTitle(favoriteArticleData);

        await navLinks.goHome();
        await homePage.getGlobalFeed();
        await homePage.articlePreview();
        await expect(page.getByText(favoriteArticleData.title, { exact: true })).toBeVisible();

        const articleCard = await homePage.articlePreview();
        await expect(articleCard.locator('.pull-xs-right')).toHaveText('0');
        const favButton = articleCard.locator('.pull-xs-right >>> *');
        await favButton.hover();
        await expect(await favButton.getAttribute('class')).toContain('btn-outline-primary');
        await homePage.addArticleToFavorites();

        await expect(articleCard.locator('.pull-xs-right')).toHaveText('1');
        const favButtonClicked = articleCard.locator('.pull-xs-right >>> *');
        await favButtonClicked.hover();
        await expect(await favButtonClicked.getAttribute('class')).toContain('btn-primary');
        await navLinks.goToProfile(userData.username);

        const profilePage = new ProfilePage(page, userData);
        await profilePage.getUsername();
        await profilePage.getMyPosts();
        await expect(page.getByText(favoriteArticleData.title, { exact: true })).toBeVisible();
        await profilePage.getFavoritedPosts();
        await expect(page.getByText(favoriteArticleData.title, { exact: true })).toBeVisible();

        await navLinks.goHome();
        await homePage.getGlobalFeed();
        await homePage.articlePreview();
        await expect(page.getByText(favoriteArticleData.title, { exact: true })).toBeVisible();
        await favButtonClicked.hover();
        await expect(await favButtonClicked.getAttribute('class')).toContain('btn-primary');
        await favButtonClicked.click();
        await navLinks.goToProfile(userData.username);
        await profilePage.getMyPosts();
        await profilePage.getFavoritedPosts();
        await expect(page.getByText(favoriteArticleData.title, { exact: true })).not.toBeVisible();

    });

    test('Post a comment', async ({ page }) => {
        const homePage = new HomePage(page);
        await homePage.getGlobalFeed();
        await homePage.clickFirstArticlePreview();
        const articlePage = new ArticlePage(page);
        await articlePage.getTitle();
        await articlePage.postComment(commentData);
        await articlePage.getComments();
        await expect(page.getByText(commentData.comment, { exact: true })).toBeVisible();

    })

});