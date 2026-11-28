// Store links, built from the product name rather than stored per deal.
//
// A deal's price came from a deals source that named the store; it did not hand over a product page URL, and inventing
// one would be a link no store showed. So each link opens that store's own search for the exact product name, which
// always resolves and always lands on the store the price was read at. The site says as much on the deal itself.

const SEARCH = {
  Amazon: (q) => `https://www.amazon.com/s?k=${q}`,
  Target: (q) => `https://www.target.com/s?searchTerm=${q}`,
  Walmart: (q) => `https://www.walmart.com/search?q=${q}`,
  'Best Buy': (q) => `https://www.bestbuy.com/site/searchpage.jsp?st=${q}`,
  'Home Depot': (q) => `https://www.homedepot.com/s/${q}`,
  'Paramount+': () => 'https://www.paramountplus.com/',
};

// The store's search page for one product, or null when the store has no search shape here.
export function storeLink(deal) {
  const build = SEARCH[deal.store];
  if (!build) return null;
  return build(encodeURIComponent(deal.product.replace(/\s+/g, ' ').trim()));
}

// Whether the link is a search rather than a product page, so the site can label it honestly.
export function isSearchLink(deal) {
  return deal.store !== 'Paramount+';
}
