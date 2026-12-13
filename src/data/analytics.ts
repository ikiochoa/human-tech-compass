// Visitor statistics with Umami Cloud (https://umami.is): no cookies, no personal data.
// Only Laura sees the dashboard, at https://cloud.umami.is.
//
// The "Website ID" for humantechcompass.com from Laura's Umami account (not a secret).
// While it is empty, no tracking code is added to the site at all.
export const analytics = {
  umamiWebsiteId: '',
  scriptUrl: 'https://cloud.umami.is/script.js',
  // Visits are only counted on these addresses, so local test builds never show up.
  domains: ['humantechcompass.com', 'www.humantechcompass.com'],
};
