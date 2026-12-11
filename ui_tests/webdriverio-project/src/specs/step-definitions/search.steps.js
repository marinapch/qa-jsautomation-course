const { Given, When, Then } = require('@wdio/cucumber-framework');
const homePage = require('../pageobjects/home.page.js');
const searchPage = require('../pageobjects/search.page.js');

Given('I am on the home page', async () => {
    await homePage.open();
});   
When('I open the search', async() => {
    await homePage.openSearch();
});    
Then('the search input field should be displayed', async () => {
    await expect(homePage.searchInput).toBeDisplayed();
});
When('I enter a search {string}', async(query) => {
   await homePage.search(query);
});
Then('the search results should be displayed', async() => {
    await expect(searchPage.resultsCounter).toBeDisplayed();
});
When('I navigate to one of the results', async() => {
    await searchPage.openResult(2);
 });
Then('the selected result page should be opened', async() => {
    await expect(browser).not.toHaveUrl("https://www.epam.com/search")
 });


Given('I am on an opened search result page', async() => {
    await homePage.open();
    await homePage.openSearch();
    await homePage.search("automation testing");
    await expect(searchPage.resultsCounter).toBeDisplayed();
    await searchPage.openResult(2);
 });
When('I click the logo', async() => {
    await homePage.goToHomePage();
 });
Then('I should be redirected to the home page', async() => {
    await expect(browser).toHaveUrl("https://www.epam.com/");
});
