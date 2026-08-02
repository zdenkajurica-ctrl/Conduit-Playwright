import { test, expect, request } from '@playwright/test';
import { RegisterPage, HomePage, NavigationBar, SettingsPage, ProfilePage } from '../pages';
import { generateUserData } from '../support/helpers.js';

test.describe('User profile creation and editing', () => {

  test('Create user and edit profile', async ({ page, request }) => {
    const userData = await generateUserData();
    await page.goto('https://conduit.bondaracademy.com');

    const navBar = new NavigationBar(page);
    await navBar.signUp();

    const registerPage = new RegisterPage(page);
    await registerPage.visit();
    await registerPage.fillUsername(userData.username);
    await registerPage.fillEmail(userData.email);
    await registerPage.fillPassword(userData.password);
    await registerPage.submitButton();
    await navBar.navbarAuthenticated(userData.username);

    const signUpResponse = await request.post('https://conduit-api.bondaracademy.com/api/users/login', {
      data: {
        user: {
          email: userData.email,
          password: userData.password
        }
      }
    });
    const signUpData = await signUpResponse.json();
    const token = signUpData.user.token;

    await navBar.goToSettings();

    const settingsPage = new SettingsPage(page);
    await settingsPage.visit();
    await settingsPage.addImage(userData.image)
    await settingsPage.fillBio(userData.bio)
    await settingsPage.submitButton();
    await navBar.goToProfile(userData.username);

    const profilePage = new ProfilePage(page, userData);
    await profilePage.getImage();
    await profilePage.getUsername();
    await profilePage.getBio();
    await profilePage.getMyPosts();
    const getMyPosts = await request.get('https://conduit-api.bondaracademy.com/api/articles?author=conduit456456&limit=10&offset=0',
      {
        headers: { Authorization: 'Token ' + token }
      })
    const myPostsList = await getMyPosts.json();
    if (myPostsList.articles.length === 0) {
      await expect(page.getByText('No articles are here... yet.', { exact: true }))
    }

    await profilePage.getFavoritedPosts();
    const getMyFavorites = await request.get('https://conduit-api.bondaracademy.com/api/articles?favorited=conduit-test-user@example.com&limit=10&offset=0',
      {
        headers: { Authorization: 'Token ' + token }
      })
    const myFavoritesList = await getMyFavorites.json();
    if (myFavoritesList.articles.length === 0) {
      await expect(page.getByText('No articles are here... yet.', { exact: true }))
    }

    await profilePage.editProfile();
    await expect(page.locator('h1')).toHaveText('Your Settings');
    await settingsPage.logoutButton();
    await navBar.navBarStart;

  });

})