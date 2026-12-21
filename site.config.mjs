// Everything you are likely to change lives here. Run `node build.mjs` afterwards.
export default {
  // Final public address, no trailing slash. Changing it updates every canonical,
  // sitemap entry, link and structured-data @id.
  baseUrl: 'https://law0115.github.io',

  // Google Search Console (either method works).
  // Bing Webmaster Tools, HTML meta tag method.
  bingMetaToken: '38DC70D5EB4BDE32FECC949B0AE9CBD3',
  googleMetaToken: 'z-Ku5Eg7WuXrdtn7f6VELOHdmQHFwBrQCu3aTSkT_u4',   // the content="..." value from the HTML tag method
  googleHtmlFile: '',    // the file name from the HTML file method, e.g. google1234abcd.html

  // Set to false to leave the birthday off every page.
  showBirthday: true,

  // Public profiles that really belong to each entity. Leave empty until confirmed.
  sameAs: { person: ['https://github.com/law0115'], lbDynamics: [], opiumAi: [] },

  // Date the site went public, and the date page content last changed (YYYY-MM-DD).
  launched: '2026-12-20',
  modified: '2026-12-21',
};
