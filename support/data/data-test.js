import { faker } from '@faker-js/faker/locale/en';


// user login data
const userData = {
    username: 'conduit-test-user',
    email: 'conduit-test-user@example.com',
    password: 'TestPassword123',
    bio: 'This is my bio',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwPg1YOX8_PIXnSu-PCTyBAJrTdCfQFNFilH3b4JD_PA&s=10'
};

// article data - unique
const articleData = {
    title: `${(faker.color.human())} ${faker.animal.type()} ${Date.now()}`,
    description: `${(faker.color.human())} ${(faker.food.fruit())}`,
    body: `${faker.lorem.lines(3)}`,
    tags: 'Test'
};

// article data - not unique
const articleDataDouble = {
    title: 'Double Article Title',
    description: 'Generic description',
    body: `${faker.lorem.lines(3)}`,
    tags: 'Test'
};

// editing article data
const newArticleData = {
    title: `${(faker.color.human())} ${faker.food.vegetable()} ${Date.now()}`,
    description: `${(faker.color.human())} ${(faker.food.fruit())} + 123`,
    body: `${faker.lorem.lines(3)}`,
    tags: 'Test1'
};

const editArticleData = {
    title: `${(faker.color.human())} ${faker.food.fruit()} ${Date.now()}`,
    description: `${(faker.color.human())} ${(faker.food.vegetable())} ${Date.now()}`,
    body: `${faker.lorem.lines(2)}`,
    tags: 'Tag 1'
};

// deleting article data
const articleDataToDelete = {
    title: `${faker.music.songName()} ${Date.now()}`,
    description: `${(faker.color.human())} ${(faker.food.vegetable())}`,
    body: `${faker.lorem.lines(3)}`,
    tags: 'Test'
};

// article to favorite
const favoriteArticleData = {
    title: `${faker.music.songName()}`,
    description: `${(faker.color.human())} ${(faker.food.vegetable())}`,
    body: `${faker.lorem.lines(3)}`,
    tags: 'Test'
}

const commentData = {
    comment: `${faker.lorem.sentence()}`
}

export { userData, articleData, articleDataDouble, newArticleData, editArticleData, articleDataToDelete, favoriteArticleData, commentData };
