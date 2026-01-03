import {expect, test} from '@playwright/test'
import { clear } from 'console'


test.beforeEach(async({page}) => {
    await page.goto('http://uitestingplayground.com/ajax')
    await page.getByText('Button Triggering AJAX Request').click()
})


// test('Auto Waiting ', async({page}) => {

//     const successButton = page.locator('.btn-primary')
//     await successButton.click()

// })


test.skip('Alternate waits', async({page}) => {

    // Wait for Element
    await page.waitForSelector('.btn-primary')

    // Wait for particular response
    await page.waitForResponse('http://uitestingplayground.com/ajax')

    // Wait for Network Calls to be completed (Not Recommended)
    await page.waitForLoadState('networkidle')

    // Wait for Timeout (Not recommended)
    await page.waitForTimeout(5000)

    // Wait for URL to be available
    await page.waitForURL('http://uitestingplayground.com/ajax')

})