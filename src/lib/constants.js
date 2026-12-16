export const BUFFER_COLOR = '#e5323b';

// Home's own "Goals this cycle" summary row (see Home.svelte) -- one fixed
// accent for the row itself, separate from each individual goal's own
// color (GOAL_COLORS below), which the expanded sub-list still uses.
export const GOALS_ROW_COLOR = '#e7b34e';

export const BUFFER_LABEL_PRESETS = ['BNPL', 'Zakat', 'Emergency', 'Misc'];

// Palette offered when creating / editing a goal.
export const GOAL_COLORS = ['#f2557a', '#6e8bff', '#3ddc97', '#f2994a', '#c084f5', '#38c6d9', '#e7b34e'];

// Generic bank-card icons -- hand-drawn to match the app's own line-icon
// style (not pulled from an icon pack) so a bank/e-wallet without a real
// logo yet still gets something more specific than a bare initial. See
// BankIcon.svelte for the actual SVG per key.
export const BANK_ICONS = [
  { key: 'bank', label: 'Bank' },
  { key: 'wallet', label: 'Wallet' },
  { key: 'card', label: 'Card' },
  { key: 'cash', label: 'Cash' },
];

// Real bank/e-wallet/BNPL logos, vendored as SVGs under public/icons/banks/
// (from https://github.com/SnorSnor9998/Payment-Icon -- Malaysia-specific,
// no LICENSE file upstream, used here for personal/local use only). Add
// more by dropping a new <slug>.svg in that folder and an entry here.
export const BANK_LOGOS = [
  { slug: 'maybank', label: 'Maybank' },
  { slug: 'cimb', label: 'CIMB' },
  { slug: 'public-bank', label: 'Public Bank' },
  { slug: 'rhb', label: 'RHB' },
  { slug: 'hong-leong-bank', label: 'Hong Leong Bank' },
  { slug: 'ambank', label: 'AmBank' },
  { slug: 'bank-islam', label: 'Bank Islam' },
  { slug: 'tabung-haji', label: 'Tabung Haji' },
  { slug: 'bank-muamalat', label: 'Bank Muamalat' },
  { slug: 'bank-rakyat', label: 'Bank Rakyat' },
  { slug: 'bsn', label: 'BSN' },
  { slug: 'affin-bank', label: 'Affin Bank' },
  { slug: 'alliance-bank', label: 'Alliance Bank' },
  { slug: 'agro-bank', label: 'Agrobank' },
  { slug: 'mbsb', label: 'MBSB Bank' },
  { slug: 'ocbc', label: 'OCBC' },
  { slug: 'uob', label: 'UOB' },
  { slug: 'hsbc', label: 'HSBC' },
  { slug: 'standard-chartered', label: 'Standard Chartered' },
  { slug: 'gx-bank', label: 'GXBank' },
  { slug: 'boost-bank', label: 'Boost Bank' },
  { slug: 'ryt-bank', label: 'Ryt Bank' },
  { slug: 'tng', label: 'Touch \'n Go eWallet' },
  { slug: 'grabpay', label: 'GrabPay' },
  { slug: 'boost', label: 'Boost' },
  { slug: 'shopeepay', label: 'ShopeePay' },
  { slug: 'mae', label: 'MAE' },
  { slug: 'alipay', label: 'Alipay' },
  { slug: 'alipayplus', label: 'Alipay+' },
  { slug: 'atome', label: 'Atome' },
  { slug: 'grabpaylater', label: 'GrabPayLater' },
  { slug: 'spaylater', label: 'SPayLater' },
  { slug: 'setel', label: 'Setel' },
];

// Card face designs -- background + matching text color + a fixed line-art
// motif per design (see CardPattern.svelte's `kind` prop), independent of
// the border/shadow accent color already offered elsewhere. "classic"
// matches the app's normal light panel look and is the default for any
// bank that predates this field.
// `accent` is the border/shadow color used for every design except classic
// (which uses the bank's own chosen color instead) -- a solid color pulled
// from that design's own gradient, so the border matches its style instead
// of a one-size-fits-all black.
export const CARD_DESIGNS = [
  {
    key: 'classic', label: 'Classic',
    bg: 'var(--panel)', fg: 'var(--hi)', dim: 'var(--dim)',
    pattern: 'arcs', patternColor: 'var(--stroke-2)', patternOpacity: 0.07,
  },
  {
    key: 'midnight', label: 'Midnight',
    bg: 'linear-gradient(135deg, #2a2f45, #0b0d16)', fg: '#f4f5fa', dim: 'rgba(244,245,250,0.62)',
    pattern: 'stars', patternColor: '#ffffff', patternOpacity: 0.14, accent: '#232840',
  },
  {
    key: 'ocean', label: 'Ocean',
    bg: 'linear-gradient(135deg, #1f7fae, #0b3b5c)', fg: '#ffffff', dim: 'rgba(255,255,255,0.68)',
    pattern: 'swell', patternColor: '#ffffff', patternOpacity: 0.18, accent: '#155a82',
  },
  {
    key: 'sunset', label: 'Sunset',
    bg: 'linear-gradient(135deg, #ff8a5c, #7b3fe4)', fg: '#ffffff', dim: 'rgba(255,255,255,0.72)',
    pattern: 'sun', patternColor: '#ffffff', patternOpacity: 0.18, accent: '#a8449a',
  },
  {
    key: 'forest', label: 'Forest',
    bg: 'linear-gradient(135deg, #2a7a52, #0d3324)', fg: '#ffffff', dim: 'rgba(255,255,255,0.66)',
    pattern: 'canopy', patternColor: '#ffffff', patternOpacity: 0.16, accent: '#1f5b3d',
  },
  {
    key: 'graphite', label: 'Graphite',
    bg: 'linear-gradient(135deg, #565c68, #1c1e24)', fg: '#ffffff', dim: 'rgba(255,255,255,0.66)',
    pattern: 'grid', patternColor: '#ffffff', patternOpacity: 0.16, accent: '#33363d',
  },
  {
    key: 'maroon', label: 'Maroon',
    bg: 'linear-gradient(135deg, #b3283f, #3d0a12)', fg: '#ffffff', dim: 'rgba(255,255,255,0.68)',
    pattern: 'rings', patternColor: '#ffffff', patternOpacity: 0.16, accent: '#6b0f1a',
  },
  {
    key: 'amber', label: 'Amber',
    bg: 'linear-gradient(135deg, #ffcf4d, #e6720e)', fg: '#2b1400', dim: 'rgba(43,20,0,0.6)',
    pattern: 'rays', patternColor: '#2b1400', patternOpacity: 0.14, accent: '#c97b12',
  },
];

// Picture designs -- same rules as the geometric ones above (one base
// colour, matching accent, white text on dark / dark text on light), but a
// flat outlined illustration (src/assets/card-art/<key>.webp) replaces the
// line-art motif. The base colour also fades over the art's left side so the
// balance always sits on a calm, flat area. Same art on front and back.
const CARD_ART = import.meta.glob('../assets/card-art/*.webp', { eager: true, query: '?url', import: 'default' });
const DARK_TEXT = { fg: '#16130e', dim: 'rgba(22,19,14,0.62)' };
const LIGHT_TEXT = { fg: '#ffffff', dim: 'rgba(255,255,255,0.7)' };
const PICTURE_DESIGNS = [
  { key: 'kl-night', label: 'KL Night', base: '#1c2140', accent: '#141830', ...LIGHT_TEXT },
  { key: 'drift', label: 'Drift', base: '#1f1f24', accent: '#141417', ...LIGHT_TEXT },
  { key: 'anime', label: 'Anime', base: '#2a1f45', accent: '#1c1430', ...LIGHT_TEXT },
  { key: 'harimau', label: 'Harimau', base: '#ffcf33', accent: '#c9970a', ...DARK_TEXT },
  { key: 'kampung', label: 'Kampung', base: '#f6e3c0', accent: '#c98a3e', ...DARK_TEXT },
  { key: 'monster', label: 'Monster', base: '#bfe8d8', accent: '#3f9b7a', ...DARK_TEXT },
  { key: 'mecha', label: 'Mecha', base: '#141a2b', accent: '#0c1020', ...LIGHT_TEXT },
  { key: 'shrine', label: 'Shrine', base: '#2b1418', accent: '#1c0b0e', ...LIGHT_TEXT },
  { key: 'penang', label: 'Penang', base: '#1b2b2e', accent: '#10191b', ...LIGHT_TEXT },
  { key: 'superbike', label: 'Superbike', base: '#171c24', accent: '#0d1016', ...LIGHT_TEXT },
  { key: 'naga', label: 'Naga', base: '#13261f', accent: '#0a1612', ...LIGHT_TEXT },
  { key: 'galaxy', label: 'Galaxy', base: '#0f1226', accent: '#080a18', ...LIGHT_TEXT },
  { key: 'langkawi', label: 'Langkawi', base: '#bfe3f2', accent: '#3d8fb3', ...DARK_TEXT },
  { key: 'cameron', label: 'Cameron', base: '#dcefc4', accent: '#6a9a3e', ...DARK_TEXT },
  { key: 'sakura', label: 'Sakura', base: '#f8d7e0', accent: '#d36b8c', ...DARK_TEXT },
  { key: 'kucing', label: 'Kucing', base: '#f9dcc4', accent: '#d18a4f', ...DARK_TEXT },
  { key: 'raya', label: 'Raya', base: '#f3e0b0', accent: '#b98a2a', ...DARK_TEXT },
];
// Shown in the slide-up "Custom design" drawer (CustomCardDrawer.svelte),
// not the swatch row.
export const PICTURE_CARD_DESIGNS = [];
for (const d of PICTURE_DESIGNS) {
  const url = CARD_ART[`../assets/card-art/${d.key}.webp`];
  if (!url) continue;
  PICTURE_CARD_DESIGNS.push({
    ...d,
    art: url,
    // Anchored right; the art's own left side already fades to the base
    // colour. The two gradients keep a calm strip of base colour under the
    // balance (left) and under the Income/Spending row (bottom edge).
    bg: `linear-gradient(0deg, ${d.base}f2 0%, ${d.base}b3 22%, transparent 42%), linear-gradient(90deg, ${d.base} 22%, transparent 48%), url("${url}") right center / cover no-repeat, ${d.base}`,
    pattern: 'none',
    picture: true,
  });
}

export function getCardDesign(key) {
  return CARD_DESIGNS.find((d) => d.key === key)
    ?? PICTURE_CARD_DESIGNS.find((d) => d.key === key)
    ?? CARD_DESIGNS[0];
}

// Only "classic" (the plain light look) can take a custom border/shadow
// color -- every other design already has a deliberate color scheme of its
// own, so it uses that design's own accent (a solid color pulled from its
// gradient) instead of the bank's chosen color, which would clash.
export function cardBorderColor(bank) {
  if (!bank.design || bank.design === 'classic') return bank.color;
  return getCardDesign(bank.design).accent;
}

// This exact "bank.type -> label" mapping was independently duplicated in
// BankFormFields.svelte, ManageBanksSheet.svelte, and BankCard.svelte (twice
// -- front/back face) even before "card" existed as a third type -- one
// shared place for it now instead of a fourth copy of a three-way ternary.
export function bankTypeLabel(type) {
  if (type === 'ewallet') return 'E-wallet';
  if (type === 'card') return 'Card';
  return 'Bank';
}

export const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];
