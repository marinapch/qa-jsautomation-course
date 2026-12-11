const homePage = require("./pageobjects/home.page.js");
const searchPage = require("./pageobjects/search.page.js");

describe("UI test suite", () => {

    it("should display search input field", async () => {
        await homePage.open();
        await homePage.openSearch();
        await expect(homePage.searchInput).toBeDisplayed();
    });

    it("should input value in input field", async () => {
        await homePage.open();
        await homePage.openSearch();
        await homePage.searchInput.addValue("automation testing");
        await expect(homePage.searchInput).toHaveValue("automation testing");
   });

    it("should display results of searching", async () => {
        await homePage.open();
        await homePage.openSearch();
        await homePage.search("automation testing");
        await expect(searchPage.resultsCounter).toBeDisplayed();
   });
    it("should navigate to searching results", async () => {
        await homePage.open();
        await homePage.openSearch();
        await homePage.search("automation testing");
        await expect(searchPage.resultsCounter).toBeDisplayed();
        await searchPage.openResult(2);
        await expect(browser).not.toHaveUrl("https://www.epam.com/search");
  });
   
    it("should navigate to main page by clicking the logo", async () => {
        await homePage.open();
        await homePage.openSearch();
        await homePage.search("automation testing");
        await expect(searchPage.resultsCounter).toBeDisplayed();
        await searchPage.openResult(2);
        await homePage.goToHomePage();
        await expect(browser).toHaveUrl("https://www.epam.com/");
});


});