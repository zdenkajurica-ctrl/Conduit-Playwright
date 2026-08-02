import { test, expect, request } from "@playwright/test";
import { faker } from '@faker-js/faker/locale/en';
import { userData, articleData, articleDataToDelete } from "../support/data/data-test";

test.describe('Manage articles via API', () => {

    test('Create 5 articles', async ({ request }) => {
        const userCredentials = {
            user: {
                email: userData.email,
                password: userData.password
            }
        }

        const objCount = 5;

        const loginResponse = await request.post(
            'https://conduit-api.bondaracademy.com/api/users/login',
            { data: userCredentials }
        );
        const body = await loginResponse.json();
        console.log(body);
        const token = body.user.token;
        console.log(token);

        for (let i = 0; i < objCount; i++) {
            const newArticle = {
                article: {
                    title: articleData.title,
                    description: articleData.description,
                    body: articleData.body,
                    tagList: articleData.tags
                }
            };

            await request.post(
                'https://conduit-api.bondaracademy.com/api/articles/',
                {
                    headers: {
                        Authorization: 'Token ' + token
                    },
                    data: newArticle
                }
            );
        }
    })

    test('Article CRUD', async ({ page, request }) => {
        const getArticlesPromise = page.waitForResponse('https://conduit-api.bondaracademy.com/api/articles?limit=10&offset=0')

        await page.goto('https://conduit.bondaracademy.com/login')
        await page.locator('[placeholder="Email"]').fill(userData.email)
        await page.locator('[placeholder="Password"]').fill(userData.password)
        await page.locator('[class="btn btn-lg btn-primary pull-xs-right"]').click()

        await getArticlesPromise;

        const userCredentials = {
            "user": {
                "email": userData.email,
                "password": userData.password
            }
        }

        const newArticleData = {
            "article": {
                "title": articleDataToDelete.title,
                "description": articleDataToDelete.description,
                "body": articleDataToDelete.body,
                "tagList": articleDataToDelete.tags
            }
        }

        const loginResponse = await request.post('https://conduit-api.bondaracademy.com/api/users/login', {
            data: userCredentials
        })
        const loginBody = await loginResponse.json()
        console.log('Login response body', loginBody)

        const token = loginBody.user.token;
        const createArticle = await request.post('https://conduit-api.bondaracademy.com/api/articles/', {
            headers: { 'Authorization': `Token ${token}` },
            data: newArticleData
        })
        expect(createArticle.status()).toBe(201)

        const createArticleBody = await createArticle.json()
        const slug = createArticleBody.article.slug;

        const getArticle = await request.get(`https://conduit-api.bondaracademy.com/api/articles/${slug}`, {
            headers: { 'Authorization': `Token ${token}` }
        })
        expect(getArticle.status()).toBe(200)

        const putData = {
            "article": {
                "title": newArticleData.article.title + " updated",
                "description": newArticleData.article.description + " updated",
                "body": newArticleData.article.body + " updated",
                "tagList": [newArticleData.article.tags + " updated"]
            }
        }

        const updateArticle = await request.put(`https://conduit-api.bondaracademy.com/api/articles/${slug}`, {
            headers: { 'Authorization': `Token ${token}` },
            data: putData
        })
        expect(updateArticle.status()).toBe(200)

        const updatedBody = await updateArticle.json()
        const updatedSlug = updatedBody.article.slug;

        const deleteArticle = await request.delete(`https://conduit-api.bondaracademy.com/api/articles/${updatedSlug}`, {
            headers: { 'Authorization': `Token ${token}` }
        })
        expect(deleteArticle.status()).toBe(204)

        const getAllArticles = await request.get('https://conduit-api.bondaracademy.com/api/articles?limit=10&offset=0', {
            headers: { 'Authorization': `Token ${token}` }
        })
        const listArticles = await getAllArticles.json()
        expect(listArticles.articles[0].title).not.toBe(newArticleData.article.title + " updated")

    })

});
