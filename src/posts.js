const articleModules = import.meta.glob("./content/*.mdx", { eager: true });
const featuredOrder = [
  "aleks-dubowski-addiction-recovery-self-taught-developer",
  "steven-cesare-building-for-freedom",
  "ryan-sales-to-zenith",
  "brian-ceo-to-saas",
  "fanti-freelancing-app-marketing",
  "petro-ukraine-products-ai",
  "danii-million-dollar-exit-starting-again",
  "pasha-forbes-to-indie-hacker",
  "building-in-public",
  "idea-to-product",
  "full-stack-journey",
];

function featuredPosition(slug) {
  const position = featuredOrder.indexOf(slug);
  // New articles follow explicitly featured posts until added to the list.
  return position === -1 ? featuredOrder.length : position;
}

export const posts = Object.values(articleModules)
  .map((article) => ({ ...article.meta, Content: article.default }))
  .sort(
    (first, second) =>
      featuredPosition(first.slug) - featuredPosition(second.slug),
  );
