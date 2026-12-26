import { cache } from 'react';
import { q } from './db';

export const defaults = {
  finder: {
    title: 'Find your visa', sub: 'Choose your destination and visa category to see timing and documents.',
    citizens: ['Bangladesh', 'India', 'Pakistan', 'Nepal', 'Sri Lanka'],
    countries: [
      { name: 'Malaysia', flag: '🇲🇾', visas: [
        { type: 'Student Visa', fee: 'Contact us for the current fee', time: '4–8 weeks after offer letter', documents: ['Valid passport', 'Offer letter', 'Academic certificates', 'Bank statement', 'Passport size photos'], note: 'Edit this text in Admin → Visa finder.' },
        { type: 'Visitor Visa', fee: 'Contact us for the current fee', time: '1–3 weeks', documents: ['Valid passport', 'Bank statement', 'Travel itinerary'], note: '' }] },
      { name: 'Canada', flag: '🇨🇦', visas: [
        { type: 'Study Permit', fee: 'Contact us for the current fee', time: 'Varies', documents: ['Valid passport', 'Letter of acceptance', 'Proof of funds'], note: '' },
        { type: 'Visitor Visa', fee: 'Contact us for the current fee', time: 'Varies', documents: ['Valid passport', 'Photograph', 'Bank statement', 'Travel itinerary'], note: '' }] },
      { name: 'United Kingdom', flag: '🇬🇧', visas: [
        { type: 'Student Visa', fee: 'Contact us for the current fee', time: '3–6 weeks', documents: ['Valid passport', 'CAS letter', 'Proof of funds'], note: '' },
        { type: 'Visit Visa', fee: 'Contact us for the current fee', time: '3 weeks', documents: ['Valid passport', 'Bank statement', 'Travel itinerary'], note: '' }] },
    ],
  },
  blog: { title: 'Visa guides and updates', sub: 'Practical articles for students planning to study abroad.' },
  site: { name: 'Malaysia Study Abroad', logo: '', phone: '+880 1234 567890', email: 'info@malaysiastudy.com', address: 'Dhaka, Bangladesh', whatsapp: '8801234567890', messenger: '#', facebook: '#', youtube: '#', linkedin: '#', x: '', instagram: '', tiktok: '', applyText: 'Apply Now', loginText: 'Log In', profileText: 'Create Profile', navHome: 'Home', navBlog: 'Blog', navVisa: 'Student Visa', navContact: 'Contact', footerText: '© {year} Malaysia Study Abroad. All rights reserved.' },
  footer: { bg: '#021557', showRegion: true, region: 'Bangladesh | English', columns: [
    { title: 'Company', links: [{ label: 'About', url: '/#why', external: false }, { label: 'Careers', url: '#', external: true }, { label: 'Partner Universities', url: '/', external: false }, { label: 'Student Visa', url: '/student-visa', external: false }] },
    { title: 'News and Media', links: [{ label: 'Press Releases', url: '#', external: true }, { label: 'Newsroom', url: '#', external: true }, { label: 'Blog', url: '/blog', external: false }] },
    { title: 'Support', links: [{ label: 'Get Support', url: '/contact', external: false }, { label: 'Track your application', url: '/track', external: false }, { label: 'Contact us', url: '/contact', external: false }, { label: 'Visa rules and policy', url: '/student-visa', external: false }] },
    { title: 'Legal and Privacy', links: [{ label: 'Legal', url: '#', external: false }, { label: 'Privacy notice', url: '#', external: false }, { label: 'Cookie preferences', url: '#', external: true }, { label: 'Your Privacy Rights', url: '#', external: false }, { label: 'Accessibility', url: '#', external: true }] },
  ] },
  seo: { indexing: true, siteUrl: '', description: 'Malaysia student visa consultancy: free profile assessment, university admission and complete visa support for students.', ogImage: '', favicon: '',
    homeTitle: '', homeDesc: '', blogTitle: '', blogDesc: '', visaTitle: '', visaDesc: '', contactTitle: '', contactDesc: '', gsc: '', bing: '', ga4: '', gtm: '' },
  theme: { font: 'Poppins', brand: '#0b3a9e', accent: '#fbbf24' },
  home: {
    heroTitle: 'Best study abroad consultants in Bangladesh', heroText: 'Expert guidance on universities, admissions, scholarships and student visas.', heroBtn: 'Get Free Consultation', heroVideo: '', heroPoster: '',
    heroIntro: true, introLeft1: 'Dream', introLeft2: 'Bigger', introLeftText: 'Best study abroad consultants in Bangladesh', introLeftSmall: 'Personal guidance on courses, universities and scholarships.',
    introRight1: 'Go', introRight2: 'Further', introRightText: 'Malaysia, UK, Canada, Australia and more.', introRightSmall: 'From your first meeting to your student visa.', introScroll: 'Scroll',
    heroCountries: ['Malaysia', 'United Kingdom', 'Canada', 'Australia', 'USA', 'Germany', 'Ireland', 'New Zealand', 'Malta', 'Japan', 'South Korea', 'China'],
    offers: [
      { country: 'Malaysia', flag: '/flags/my.svg', image: '', title: 'Study Nursing in Malaysia', text: 'Explore nursing programmes in Malaysia with guidance on admission, documents and your student visa.', btn: 'Apply now for more details', url: '/contact' },
      { country: 'United Kingdom', flag: '/flags/gb.svg', image: '', title: 'Study in the UK', text: 'Get help choosing a university, preparing your documents and applying for your UK student visa.', btn: 'Apply now for more details', url: '/contact' },
      { country: 'Canada', flag: '/flags/ca.svg', image: '', title: 'Study in Canada', text: 'Plan your study permit, proof of funds and admission with a dedicated counsellor.', btn: 'Apply now for more details', url: '/contact' },
      { country: 'Australia', flag: '/flags/au.svg', image: '', title: 'Study in Australia', text: 'Find the right course and intake, and get your application checked before you submit it.', btn: 'Apply now for more details', url: '/contact' },
    ],
    presence: { badge: 'Our presence', title: 'Across Bangladesh, close to you', text: 'Visit our office for one-on-one counselling with our study abroad experts.', countLabel: 'Branches in Bangladesh', callText: 'Call', mapImage: '',
      branches: [{ name: 'Dhaka', area: 'Head office', lat: '23.81', lng: '90.41', url: '' }] },
    statsTitle: 'Join the Study Abroad Revolution', statsSub: 'Begin your global education journey with trusted support for admissions, visas and scholarships.',
    destTitle: 'Study Destinations We Specialize In', destSub: 'We help you explore leading study destinations and choose the right country for your academic and professional growth.',
    destinations: [
      { name: 'Malaysia', flag: '/flags/my.svg', image: '', text: 'Affordable, internationally recognised degrees with a comfortable student life.', url: '/student-visa' },
      { name: 'UK', flag: '/flags/gb.svg', image: '', text: "Plan a one-year master's at a globally recognised university.", url: '/contact' },
      { name: 'Canada', flag: '/flags/ca.svg', image: '', text: 'Quality education and post-study work options.', url: '/contact' },
      { name: 'Ireland', flag: '/flags/ie.svg', image: '', text: 'Study in an English-speaking country with a busy tech sector.', url: '/contact' },
      { name: 'USA', flag: '/flags/us.svg', image: '', text: 'A huge choice of universities, courses and campus life.', url: '/contact' },
      { name: 'Germany', flag: '/flags/de.svg', image: '', text: 'Low-tuition public universities with strong engineering courses.', url: '/contact' },
      { name: 'Australia', flag: '/flags/au.svg', image: '', text: 'Strong universities with a wide choice of courses and intakes.', url: '/contact' },
      { name: 'New Zealand', flag: '/flags/nz.svg', image: '', text: 'Practical, research-led courses in safe and friendly cities.', url: '/contact' },
    ],
    processTitle: 'Our Step-by-Step Process', processSub: 'A smooth application journey with personalised counselling, university selection, document preparation and admission support.', processBtn: 'Free Counselling', processNext: 'Up next',
    process: [
      { label: 'Counselling', title: 'Personalized Counselling', text: 'Our consultants sit with you to understand your goals, profile, budget and preferences.', tags: 'Goal setting, Profile review, Budget planning, Preferences' },
      { label: 'Shortlisting', title: 'University Shortlisting & Admission Strategy', text: 'We match universities and courses to your profile and plan your applications.', tags: 'Course match, University list, Intake planning' },
      { label: 'Documents', title: 'Document Preparation', text: 'We help you collect, prepare and check every document before it is sent.', tags: 'Checklist, SOP guidance, Document review' },
      { label: 'Application', title: 'University Application', text: 'Your applications are submitted and followed up until you receive an offer.', tags: 'Submission, Follow-up, Offer letter' },
      { label: 'Visa', title: 'Student Visa Support', text: 'Complete help with your visa file, funds and interview preparation.', tags: 'Visa file, Proof of funds, Interview practice' },
      { label: 'Pre-Departure', title: 'Pre-Departure Briefing', text: 'Get ready to travel with advice on flights, accommodation and packing.', tags: 'Flights, Accommodation, Briefing' },
      { label: 'Post-Arrival', title: 'Post-Arrival Support', text: 'We stay in touch and help you settle in after you arrive.', tags: 'Settling in, Registration, Ongoing help' },
    ],
    ticker: ['Free profile assessment for every student', 'Offer letters from top Malaysian universities', 'Track your application online, any time', 'Dedicated counsellor from start to finish', 'Scholarship guidance available'],
    eyebrow: 'STUDY • EXPLORE • BUILD YOUR FUTURE', title1: 'Malaysia', title2: 'Student Visa',
    subtitle: 'Your Global Education Journey Starts Here!', bullets: ['World-Class Education', 'Affordable Living', 'Easy Visa Process'],
    btn1: 'Apply for Malaysia Student Visa', btn2: 'Student Visa details', heroImage: '', heroImageAlt: '', heroSlides: [], heroInterval: '4', heroAuto: true,
    features: [{ icon: '🎓', title: 'Top Ranking Universities' }, { icon: '🌐', title: 'International Exposure' }, { icon: '🛡️', title: '100% Genuine Visa Support' }, { icon: '🎧', title: 'Expert Guidance' }, { icon: '🤝', title: 'Trusted by Thousands' }],
    uniTitle: 'Top Universities Around the World', uniSub: "Explore some of the world's well-known universities. Our counsellors help you shortlist and apply to institutions like these.",
    universities: [{ name: 'Harvard University', logo: '' }, { name: 'Stanford University', logo: '' }, { name: 'MIT', logo: '' }, { name: 'University of Oxford', logo: '' }, { name: 'University of Cambridge', logo: '' }, { name: 'Imperial College London', logo: '' }, { name: 'University of Melbourne', logo: '' }, { name: 'Johns Hopkins University', logo: '' }, { name: 'University of Edinburgh', logo: '' }, { name: "King's College London", logo: '' }, { name: 'New York University', logo: '' }, { name: 'UNSW Sydney', logo: '' }, { name: 'University of Toronto', logo: '' }, { name: 'London School of Economics', logo: '' }, { name: 'University of Manchester', logo: '' }, { name: 'University of Queensland', logo: '' }],
    whyTitle: 'Why Choose Us?', why: ['Professional & Experienced Team', 'Fast & Hassle-Free Process', 'Complete Guidance from A to Z', 'Affordable Consultancy Service', 'Dedicated Student Support'], whyBtn: 'Get Free Consultation', whyImage: '', whyImageAlt: '',
    stepsTitle: 'Our Simple Visa Process', stepsSub: 'Follow a few easy steps to make your dream come true.',
    steps: [{ icon: '📄', title: 'Choose Your Course' }, { icon: '📝', title: 'Submit Application' }, { icon: '✅', title: 'Get Offer Letter' }, { icon: '🛂', title: 'Apply for Student Visa' }, { icon: '✈️', title: 'Fly to Malaysia' }],
    stats: [{ value: '5000', suffix: '+', label: 'Students guided' }, { value: '98', suffix: '%', label: 'Visa success rate' }, { value: '25', suffix: '+', label: 'Partner universities' }, { value: '10', suffix: '+', label: 'Years of experience' }],
    storiesTitle: 'What Our Students Say', storiesSub: 'Real Stories. Real Dreams. Real Success.', writeReview: 'Write a Google review',
    stories: [{ name: 'Rahat Islam', uni: 'UTM, Malaysia', text: 'Thanks to this consultancy, I got my Malaysia Student Visa. Now I am studying at UTM.', image: '' }, { name: 'Ayesha Akter', uni: "Taylor's University", text: 'Excellent support and guidance. Highly recommended!', image: '' }, { name: 'Imran Hossain', uni: 'MMU, Malaysia', text: 'The process was very smooth. Thank you for your great service.', image: '' }],
    ctaTitle: 'Start Your Malaysia Study Journey Today!', ctaText: 'Get expert guidance and apply now for a brighter future.', ctaBtn: 'Contact Us Now',
  },
  visa: {
    title: 'Malaysia Student Visa',
    intro: 'Everything you need to know about studying in Malaysia.',
    heroImage: '', heroAlt: '',
    sections: [
      { heading: 'Who can apply?', text: 'Any international student with an offer letter from a Malaysian university.' },
      { heading: 'How long does it take?', text: 'Usually 4–8 weeks after the offer letter.' }
    ],
    requirements: ['Valid passport', 'Offer letter', 'Academic certificates', 'Bank statement', 'Passport size photos'],
    faqs: [
      { q: 'Who can apply for a Malaysia Student Visa?', a: 'Any international student who has received an offer letter from an approved Malaysian university or college.' },
      { q: 'How long does the visa process usually take?', a: 'Typically 4 to 8 weeks after receiving the offer letter and submitting complete documents.' },
      { q: 'Can I track my application status?', a: 'Yes, you can track your application progress anytime using our tracking page or by contacting your counsellor.' }
    ]
  },
  contact: { showMap: true, mapAddress: '', mapEmbed: '', mapTitle: 'Find us on the map', title: 'Contact Us', intro: 'Tell us about your plan and we will get back to you soon.', successMsg: 'Thank you! We will contact you soon.' },
};

const merge = (d, s) => {
  if (Array.isArray(d)) return Array.isArray(s) ? s : d;
  if (d && typeof d === 'object') { const o = {}; for (const k of Object.keys(d)) o[k] = merge(d[k], s?.[k]); return o; }
  return s === undefined || s === null ? d : s;
};

export const getContent = cache(async function getContent() {
  let c; try { const r = await q("SELECT v FROM settings WHERE k='content'"); c = merge(defaults, r[0] ? JSON.parse(r[0].v) : {}); } catch { c = merge(defaults, {}); }
  return withNav(c);
});

// The header has exactly four pages and no dropdowns. Only the labels are editable.
export const withNav = (c) => ({ ...c, nav: [
  { label: c.site.navHome || 'Home', href: '/' }, { label: c.site.navBlog || 'Blog', href: '/blog' },
  { label: c.site.navVisa || 'Student Visa', href: '/student-visa' }, { label: c.site.navContact || 'Contact', href: '/contact' }] });

export const img = (u) => u || '';

// Only lets safe link / image addresses through (blocks javascript:, data:, etc.)
export const safeUrl = (u) => { const v = String(u ?? '').trim(); return /^(?:\/(?!\/)|#|https?:\/\/|mailto:|tel:)[^\s<>"'`]*$/i.test(v) ? v : ''; };
