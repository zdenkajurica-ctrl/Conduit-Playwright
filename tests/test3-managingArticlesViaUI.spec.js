import { test, expect, request } from '@playwright/test';
import { LoginPage, HomePage, NavigationBar, ArticleEditorPage, ArticlePage } from '../pages';
import { userData, articleData, articleDataDouble, newArticleData, editArticleData, articleDataToDelete } from '../support/data/data-test.js';

test.describe('Managing articles via UI', () => {

    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.visit();
        await loginPage.fillEmail(userData.email);
        await loginPage.fillPassword(userData.password);
        await loginPage.submitButton();
    });

    test('Create a new article', async ({ page }) => {
        const navLinks = new NavigationBar(page);
        await navLinks.navbarAuthenticated(userData.username);
        await navLinks.createNewArticle();

        const newArticle = new ArticleEditorPage(page);
        await newArticle.fillTitle(articleData.title);
        await newArticle.fillDescription(articleData.description);
        await newArticle.fillBody(articleData.body);
        await newArticle.fillTags(articleData.tags);
        await newArticle.submitButton();

        const articlePage = new ArticlePage(page);
        await articlePage.getTitle(articleData);

        const navBar = new NavigationBar(page);
        await navBar.goHome();
        await expect(page.getByText('Global Feed')).toBeVisible();
        await expect(page.getByText(articleData.title)).toBeVisible();

    });

    test('Create a new article with existing title', async ({ page }) => {
        const navLinks = new NavigationBar(page);
        await navLinks.navbarAuthenticated(userData.username);
        await navLinks.createNewArticle();

        const existingTitle = `${articleDataDouble.title}-${Date.now()}`;

        const newArticle = new ArticleEditorPage(page);
        await newArticle.fillTitle(existingTitle);
        await newArticle.fillDescription(articleDataDouble.description);
        await newArticle.fillBody(articleDataDouble.body);
        await newArticle.fillTags(articleDataDouble.tags);
        await newArticle.submitButton();

        const articlePage = new ArticlePage(page);
        await articlePage.getTitle({ ...articleDataDouble, title: existingTitle });

        await newArticle.visit();
        await newArticle.fillTitle(existingTitle);
        await newArticle.fillDescription(articleDataDouble.description);
        await newArticle.fillBody(articleDataDouble.body);
        await newArticle.fillTags(articleDataDouble.tags);
        await newArticle.submitButton();
        await newArticle.errorMessage();
    });

    test('Edit article', async ({ page }) => {
        const navLinks = new NavigationBar(page);
        await navLinks.navbarAuthenticated(userData.username);
        await navLinks.createNewArticle();

        const newArticle = new ArticleEditorPage(page);
        await newArticle.fillTitle(newArticleData.title);
        await newArticle.fillDescription(newArticleData.description);
        await newArticle.fillBody(newArticleData.body);
        await newArticle.fillTags(newArticleData.tags);
        await newArticle.submitButton();

        const articlePage = new ArticlePage(page);
        await articlePage.editArticleFromHeader();

        const editArticle = new ArticleEditorPage(page);
        await editArticle.fillTitle(newArticleData.title);
        await editArticle.fillDescription(editArticleData.description);
        await editArticle.fillBody(editArticleData.body);
        await editArticle.fillTags(editArticleData.tags);
        await editArticle.submitButton();

        const editedArticlePage = new ArticlePage(page);
        await editedArticlePage.getTitle(newArticleData);
        await editedArticlePage.getArticleBody(editArticleData);

        await navLinks.goHome();
        const homePage = new HomePage(page);
        await homePage.getGlobalFeed();
        await homePage.articlePreview();
        await expect(page.getByText(newArticleData.title)).toBeVisible();
    });

    test('Delete article', async ({ page }) => {
        const navLinks = new NavigationBar(page);
        await navLinks.navbarAuthenticated(userData.username);
        await navLinks.createNewArticle();

        const newArticle = new ArticleEditorPage(page);
        await newArticle.fillTitle(articleDataToDelete.title);
        await newArticle.fillDescription(articleDataToDelete.description);
        await newArticle.fillBody(articleDataToDelete.body);
        await newArticle.fillTags(articleDataToDelete.tags);
        await newArticle.submitButton();

        const articlePage = new ArticlePage(page);
        await articlePage.deleteArticleFromHeader();
        await navLinks.goHome();
        const homePage = new HomePage(page);
        await homePage.getGlobalFeed();
        await expect(page.getByText(articleDataToDelete.title)).not.toBeVisible();
    });


});