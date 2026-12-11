const Page = require("./page.js");

class HomePage extends Page {
constructor() {
    super("/");
    }
get searchButton() {
    return $(".header-search__button");
}
get searchInput() {
    return $("#new_form_search");
}
get searchSubmitButton() {
    return $(".custom-search-button");
}
get logoButton() {
    return $(".header__logo-link");
}    
async openSearch() {
    await this.searchButton.click();
}
async search(text) {
    await this.searchInput.addValue(text);
    await this.searchSubmitButton.click();
}
async goToHomePage() {
    await this.logoButton.click();
}   
}

module.exports = new HomePage();