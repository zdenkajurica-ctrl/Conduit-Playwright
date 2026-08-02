import { test, expect } from '@playwright/test';
import { generateUserData, newUserData, createUserViaApi } from '../support/helpers.js';
import { LoginPage, NavigationBar } from '../pages';

test.describe('Login Page', () => {
  test.beforeAll(async ({ request }) => {
    const loginResult = await createUserViaApi(request);
    expect(loginResult.response.status()).toBe(201);
  });

  test('Sign In without credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.visit();
    await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible();
    await loginPage.clearEmail();
    await loginPage.clearPassword();
    await loginPage.disabledButton();
  });

  test('Sign In without password', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.visit();
    await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible();
    await loginPage.fillEmail(newUserData.email);
    await loginPage.clearPassword();
    await loginPage.disabledButton();
  });

  test('Sign In without email', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.visit();
    await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible();
    await loginPage.clearEmail();
    await loginPage.fillPassword(newUserData.password);
    await loginPage.disabledButton();
  });

  test('Sign In with invalid email', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.visit();
    await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible();
    await loginPage.fillEmail(newUserData.email + 1);
    await loginPage.fillPassword(newUserData.password);
    await loginPage.submitButton();
    await loginPage.errorMessage();
  });

  test('Sign In with invalid password', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.visit();
    await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible();
    await loginPage.fillEmail(newUserData.email);
    await loginPage.fillPassword(newUserData.password + 1);
    await loginPage.submitButton();
    await loginPage.errorMessage();
  });

  test('Sign In with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.visit();
    await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible();
    await loginPage.fillEmail(newUserData.email);
    await loginPage.fillPassword(newUserData.password);
    await loginPage.submitButton();
    const navlinks = new NavigationBar(page);
    await navlinks.navbarAuthenticated(newUserData.username);

  });

})