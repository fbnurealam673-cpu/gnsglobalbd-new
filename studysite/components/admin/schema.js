// What each page editor shows. type: text | area | image | color | font | list (of objects) | strings
const T = (k, label, hint, max) => ({ k, label, type: 'text', hint, max });
const A = (k, label, hint, max) => ({ k, label, type: 'area', hint, max });
const C = (k, label) => ({ k, label, type: 'check' });
const I = (k, label, hint) => ({ k, label, type: 'image', hint });
export const FONTS = ['Poppins', 'Inter', 'Roboto', 'Open Sans', 'Montserrat', 'Lato', 'Nunito', 'Hind Siliguri', 'Noto Sans Bengali', 'Playfair Display'];

export const PAGES = {
  home: { label: 'Home', icon: '🏠', url: '/', path: 'home', note: 'Sections appear on the home page in the same order as below.', sections: [
    { title: 'Hero (video / images)', fields: [T('heroTitle', 'Big heading'), A('heroText', 'Short text'), T('heroBtn', 'Button text'),
      T('heroVideo', 'Background video link', 'A YouTube link, or a direct https://….mp4 link. Leave empty to use the images below. With no video and no image, a built-in animated skyline is shown.'), I('heroPoster', 'Video cover image'),
      { k: 'heroSlides', label: 'Background images (used when there is no video)', type: 'list', name: 'alt', of: [I('image', 'Desktop image', 'Size: 1920 x 900 px.'), I('mobileImage', 'Mobile image', 'Size: 800 x 1200 px.'), T('alt', 'Image alt text (SEO)', '', 200)] },
      T('heroInterval', 'Seconds per image'), { k: 'heroCountries', label: 'Countries sliding at the bottom', type: 'strings' }] },
    { title: 'Hero opening animation (small frame that grows on scroll)', fields: [C('heroIntro', 'Show the opening animation (untick to start with the full-width hero)'),
      T('introLeft1', 'Left: line 1'), T('introLeft2', 'Left: line 2 (coloured)'), T('introLeftText', 'Left: text'), T('introLeftSmall', 'Left: small text'),
      T('introRight1', 'Right: line 1'), T('introRight2', 'Right: line 2 (coloured)'), T('introRightText', 'Right: text'), T('introRightSmall', 'Right: small text'), T('introScroll', 'Scroll hint')] },
    { title: 'Offer banners slider', fields: [{ k: 'offers', label: 'Banners', type: 'list', name: 'title', of: [T('country', 'Country name'), T('flag', 'Flag', 'e.g. /flags/my.svg (also gb, ca, au, us, de, ie, nz, jp, kr, cn) or upload your own'), I('flag', 'Or upload a flag'), I('image', 'Photo', 'Best size 900 x 600 px. For a ready-made banner, upload it here and leave Title and Text empty.'), T('title', 'Title'), A('text', 'Text'), T('btn', 'Button text'), T('url', 'Button link')] }] },
    { title: 'Branches and map', path: 'home.presence', fields: [T('badge', 'Small label'), T('title', 'Title'), A('text', 'Text'), T('countLabel', 'Text beside the number'), T('callText', 'Call button text', 'The phone number comes from Settings.'),
      { k: 'branches', label: 'Branches', type: 'list', name: 'name', of: [T('name', 'City'), T('area', 'Area / address'), T('lat', 'Latitude', 'In Google Maps, right-click the place to copy latitude, longitude.'), T('lng', 'Longitude'), T('url', 'Google Maps link')] }, I('mapImage', 'Own map image (optional, replaces the drawn map)')] },
    { title: 'Numbers', fields: [T('statsTitle', 'Title'), A('statsSub', 'Subtitle'), { k: 'stats', label: 'Numbers', type: 'list', name: 'label', of: [T('value', 'Number (e.g. 5000)'), T('suffix', 'After number (e.g. + or %)'), T('label', 'Label')] }] },
    { title: 'Study destinations', fields: [T('destTitle', 'Title'), A('destSub', 'Subtitle'), { k: 'destinations', label: 'Countries', type: 'list', name: 'name', of: [T('name', 'Country'), I('image', 'Photo', 'Best size 900 x 600 px. Empty = built-in illustration.'), T('flag', 'Flag', 'e.g. /flags/my.svg (also gb, ca, au, us, de, ie, nz, jp, kr, cn) or upload your own'), A('text', 'Text'), T('url', 'Button link')] }] },
    { title: 'University logos (two sliding rows)', fields: [T('uniTitle', 'Title'), T('uniSub', 'Subtitle'), { k: 'universities', label: 'Universities', type: 'list', name: 'name', of: [T('name', 'Name'), I('logo', 'Logo', 'Transparent PNG or WEBP. Empty = the name is shown as text.')] }] },
    { title: 'Reviews slider', fields: [T('storiesTitle', 'Title'), T('storiesSub', 'Subtitle'), T('writeReview', 'Google "write a review" button text'), { k: 'stories', label: 'Your own reviews (shown with Google reviews)', type: 'list', name: 'name', of: [T('name', 'Student name'), T('uni', 'University'), A('text', 'Story'), I('image', 'Photo')] }] },
    { title: 'Step-by-step process', fields: [T('processTitle', 'Title'), A('processSub', 'Subtitle'), T('processNext', '"Up next" text'), T('processBtn', 'Button text'), { k: 'process', label: 'Steps', type: 'list', name: 'label', of: [T('label', 'Short name'), T('title', 'Heading'), A('text', 'Text'), T('tags', 'Points', 'Separate with commas.')] }] },
  ] },
  blog: { label: 'Blog page', icon: '📰', url: '/blog', path: 'blog', sections: [{ title: 'Blog page heading', fields: [T('title', 'Page title'), A('sub', 'Subtitle')] }], note: 'To write or edit articles go to Posts.' },
  visa: { label: 'Visa page', icon: '🛂', url: '/student-visa', path: 'visa', sections: [
    { title: 'Page heading', fields: [T('title', 'Page title'), A('intro', 'Introduction'), I('heroImage', 'Banner image'), T('heroAlt', 'Banner image alt text (SEO)')] },
    { title: 'Content sections', fields: [{ k: 'sections', label: 'Sections', type: 'list', name: 'heading', of: [T('heading', 'Heading'), A('text', 'Text')] }] },
    { title: 'Requirements checklist', fields: [{ k: 'requirements', label: 'Requirements', type: 'strings' }] },
    { title: 'FAQ', fields: [{ k: 'faqs', label: 'FAQs', type: 'list', name: 'q', of: [T('q', 'Question'), A('a', 'Answer')] }] }] },
  contact: { label: 'Contact page', icon: '✉️', url: '/contact', path: 'contact', sections: [
    { title: 'Page text', fields: [T('title', 'Page title'), A('intro', 'Introduction'), T('successMsg', 'Message shown after sending')] },
    { title: 'Map location', fields: [{ k: 'showMap', label: 'Show map on the Contact page', type: 'check' }, T('mapTitle', 'Map heading'), A('mapAddress', 'Location / address for the map', 'Type the full address or place name, e.g. "Dhanmondi 27, Dhaka". The map updates automatically. Empty = uses the address from Settings.'), A('mapEmbed', 'Or paste a Google Maps embed code (optional)', 'In Google Maps: Share → Embed a map → Copy HTML, then paste it here. This overrides the address above.')] }], note: 'Phone, email and address are in Settings.' },
  footer: { label: 'Footer', hidden: true, url: '/', path: 'footer', note: 'Social media icons only appear when a link is filled in. The copyright line can use {year} for the current year.', sections: [
    { title: 'Footer columns', fields: [{ k: 'columns', label: 'Columns (each has a heading and links)', type: 'list', name: 'title', of: [T('title', 'Column heading'),
      { k: 'links', label: 'Links', type: 'list', name: 'label', of: [T('label', 'Link text'), T('url', 'Link address', 'Use /contact for pages of this site or https://... for other sites. # = no link yet.'), C('external', 'Show ↗ arrow and open in a new tab')] }] }] },
    { title: 'Region / language box', fields: [C('showRegion', 'Show the region / language box'), T('region', 'Text', 'Example: Bangladesh | English')] },
    { title: 'Colour', fields: [{ k: 'bg', label: 'Footer background colour', type: 'color' }] },
  ], extra: [{ title: 'Social media links', path: 'site', fields: [T('facebook', 'Facebook URL'), T('instagram', 'Instagram URL'), T('x', 'X (Twitter) URL'), T('linkedin', 'LinkedIn URL'), T('youtube', 'YouTube URL'), T('tiktok', 'TikTok URL')] },
    { title: 'Copyright line', path: 'site', fields: [T('footerText', 'Copyright text', 'Use {year} to show the current year automatically.')] }] },
  seo: { label: 'SEO', hidden: true, url: '/sitemap.xml', viewLabel: 'View sitemap ↗', path: 'seo', note: 'Your sitemap is at /sitemap.xml and robots file at /robots.txt. Submit the sitemap in Google Search Console. Blog posts have their own SEO box inside each post.', sections: [
    { title: 'Site-wide SEO', fields: [T('siteUrl', 'Website address', 'Your live address, e.g. https://yourdomain.com (used for the sitemap, canonical links and social previews).'), A('description', 'Default meta description', 'Used on any page that has no description of its own.', 320),
      I('ogImage', 'Social share image', 'Shown when your site is shared on Facebook, WhatsApp, LinkedIn. Best size 1200 x 630 px.'), I('favicon', 'Favicon (browser tab icon)', 'Square PNG, at least 64 x 64 px.'),
      C('indexing', 'Allow search engines to index this website (untick only while testing)')] },
    { title: 'Home page', fields: [T('homeTitle', 'Meta title', 'Best 50-60 characters. Leave empty to use the site title.', 70), A('homeDesc', 'Meta description', 'Best 140-160 characters.', 320)] },
    { title: 'Blog page', fields: [T('blogTitle', 'Meta title', 'Best 50-60 characters.', 70), A('blogDesc', 'Meta description', 'Best 140-160 characters.', 320)] },
    { title: 'Student Visa page', fields: [T('visaTitle', 'Meta title', 'Best 50-60 characters.', 70), A('visaDesc', 'Meta description', 'Best 140-160 characters.', 320)] },
    { title: 'Contact page', fields: [T('contactTitle', 'Meta title', 'Best 50-60 characters.', 70), A('contactDesc', 'Meta description', 'Best 140-160 characters.', 320)] },
    { title: 'Google tools', fields: [T('gsc', 'Google Search Console verification', 'In Search Console choose "HTML tag" and paste the whole tag or just the code from content="...".'),
      T('ga4', 'Google Analytics 4 Measurement ID', 'Looks like G-XXXXXXXXXX. If GA4 is already set up inside Tag Manager, leave this empty so visits are not counted twice.'), T('gtm', 'Google Tag Manager container ID', 'Looks like GTM-XXXXXXX.'),
      T('bing', 'Bing Webmaster verification (optional)', 'Paste the code or the whole meta tag.')] },
  ] },
};
