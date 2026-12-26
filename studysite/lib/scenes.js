// Built-in illustrations used until a photo is uploaded in the admin panel.
const HAVE = ['my', 'gb', 'ca', 'au', 'us', 'de', 'ie', 'nz'];
export const HERO_SCENE = '/scenes/hero.svg';
export const sceneFor = (flag) => { const c = String(flag || '').match(/\/flags\/([a-z]{2})\.svg/)?.[1]; return `/scenes/${HAVE.includes(c) ? c : 'campus'}.svg`; };
