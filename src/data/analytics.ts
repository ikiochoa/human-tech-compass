// Visitor statistics with Umami Cloud (https://umami.is): no cookies, no personal data.
// Only Laura sees the dashboard, at https://cloud.umami.is.
//
// The "Website ID" from Laura's Umami account (not a secret). While it is empty, no tracking code is added.
// The free plan allows one website, so this site shares the ID of lauraochoa.ch: in the Umami
// dashboard, filter by hostname to see only humantechcompass.com.
export const analytics = {
  umamiWebsiteId: '1975dd93-28a9-46ac-bca0-66701890fee3',
  scriptUrl: 'https://cloud.umami.is/script.js',
  // Visits are only counted on these addresses, so local test builds never show up.
  domains: ['humantechcompass.com', 'www.humantechcompass.com'],
};
