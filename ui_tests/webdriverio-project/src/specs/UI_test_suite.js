describe("UI test suite", () => {

   it("should display search input field", async () => {
    await browser.url("/");
    await $(".header-search__button").click();
    await expect($("#new_form_search")).toBeDisplayed();
  });
  
   it("should input value in input field", async () => {
    await browser.url("/");
    await $(".header-search__button").click();
    await $("#new_form_search").addValue("automation testing");
    await expect($("#new_form_search")).toHaveValue("automation testing");
   });

   it("should display results of searching", async () => {
    await browser.url("/");
    await $(".header-search__button").click();
    await $("#new_form_search").addValue("automation testing");
    await $(".custom-search-button").click();
    await expect ($(".search-results__counter")).toBeDisplayed();
});

    it("should navigate to searching results", async () => {
    await browser.url("/");
    await $(".header-search__button").click();
    await $("//input[@id='new_form_search']").addValue("automation testing");
    await $(".custom-search-button").click();
    await expect ($(".search-results__counter")).toBeDisplayed();
    const links = await $$(".search-results__title-link");

    await links[2].click();
    await expect(browser).toHaveUrl("https://www.epam.com/about/newsroom/in-the-news/2021/continuous-testing-and-the-power-of-automation");
  });

   it("should navigate to main page by clicking the logo", async () => {
    await browser.url("/");
   
    await $(".header-search__button").click();
    await $("#new_form_search").addValue("automation testing");
    await $(".custom-search-button").click();
    await expect ($(".search-results__counter")).toBeDisplayed();
    const links = await $$(".search-results__title-link");

    await links[2].click();
    await $(".header__logo-link").click();
    await expect(browser).toHaveUrl("https://www.epam.com/");
});
})