/*
First we need to import playwright test from library
*/

import {test} from '@playwright/test'

test('My First Test',  async ({page}) => {

    await page.goto('http://localhost:4200/')
    await page.getByText('Forms').click()
    await page.getByText('Form Layouts').click()

})

/*
Sample Test Suite Syntax
test.describe('test suite 1', () => {

    test('My First Test', () => {

    })

    test('My Second Test', () => {

    })


})

*/