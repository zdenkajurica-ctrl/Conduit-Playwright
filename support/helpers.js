import { request } from '@playwright/test';
import { faker } from '@faker-js/faker/locale/en';
import { userData } from './data/data-test.js';

// user data creation
async function generateUserData() {
    const username = `qauser-${faker.string.alphanumeric(4)}`;
    const user = {
        username,
        email: `${username}@example.com`,
        password: username,
        bio: userData.bio,
        image: userData.image
    };
    return user;
}

// creating new user via api
let newUserData = null;

async function createUserViaApi(request, user = null) {
    let newUser = user;
    if (newUser === null || newUser === undefined) {
        newUser = await generateUserData();
    };

    const payload = {
        user: {
            username: newUser.username,
            email: newUser.email,
            password: newUser.password
        }
    };

    const response = await request.post('https://conduit-api.bondaracademy.com/api/users', {
        data: payload
    });

    newUserData = newUser;
    return { user: newUser, response };
}
export { generateUserData, newUserData, createUserViaApi };
