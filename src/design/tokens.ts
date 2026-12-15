/**
 * Saha design tokens.
 * Chalk + ink carry ~85% of every screen. Lichen/mineral are rare surfaces.
 * Vermilion is the signature: a mark, a full stop, a single line — never a wash.
 */
export const color = {
  chalk: '#F5F3ED',
  ink: '#252822',
  lichen: '#C9CEBA',
  mineral: '#B0BECC',
  vermilion: '#B5573E',
  /** Vermilion darkened for small text: 5.4:1 on chalk (vermilion itself is 4.3:1, large text only). */
  vermilionText: '#9C4630',
  secondary: '#62645B',
  rule: '#CBC9BF',
  /** a hair lighter chalk for raised/pressed surfaces */
  chalkDeep: '#ECE9E0',
  inkSoft: 'rgba(245,243,237,0.72)',
} as const;

export const semantic = {
  bg: color.chalk,
  text: color.ink,
  textMuted: color.secondary,
  rule: color.rule,
  signal: color.vermilion,
  signalText: color.vermilionText,
  surfaceDark: color.ink,
  onDark: color.chalk,
} as const;

/** 4px increments */
export const space = (n: number) => n * 4;
export const MARGIN = 24; // page margin
export const GUTTER = 8;

export const radius = { xs: 2, sm: 4, md: 8, lg: 12, sheet: 20 } as const;

export const font = {
  serif: 'Newsreader_400Regular',
  serifMedium: 'Newsreader_500Medium',
  serifItalic: 'Newsreader_400Regular_Italic',
  serifMediumItalic: 'Newsreader_500Medium_Italic',
  sans: 'Geist_400Regular',
  sansMedium: 'Geist_500Medium',
  sansSemi: 'Geist_600SemiBold',
  // Devanagari (Hindi, Marathi)
  deSerif: 'NotoSerifDevanagari_400Regular',
  deSerifMedium: 'NotoSerifDevanagari_500Medium',
  deSans: 'NotoSansDevanagari_400Regular',
  deSansMedium: 'NotoSansDevanagari_500Medium',
} as const;

/**
 * Type scale — starting points, tuned optically per screen via overrides.
 * Display tracks tight; metadata tracks open.
 */
export const type = {
  display: { size: 64, line: 62, track: -2.2, serif: true },
  title: { size: 44, line: 44, track: -1.2, serif: true },
  editorial: { size: 30, line: 33, track: -0.5, serif: true },
  lede: { size: 22, line: 26, track: -0.3, serif: true },
  section: { size: 17, line: 22, track: -0.1, serif: false, medium: true },
  body: { size: 15, line: 22, track: 0, serif: false },
  ops: { size: 14, line: 20, track: 0, serif: false },
  meta: { size: 12, line: 16, track: 0.2, serif: false },
  micro: { size: 11, line: 14, track: 0.6, serif: false },
} as const;
export type TypeVariant = keyof typeof type;

export const layout = { maxWidth: 480, tabBar: 60 } as const;
