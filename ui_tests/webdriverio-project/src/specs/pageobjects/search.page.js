const Page = require("./page.js");

class SearchPage extends Page {
constructor() {
    super("/search");
}
get resultsCounter() {
    return $(".search-results__counter");
}
get resultLinks() {
    return $$(".search-results__title-link");
}
async openResult(index) {
    const links = await this.resultLinks;
    await links[index].click();
}
}

module.exports = new SearchPage();