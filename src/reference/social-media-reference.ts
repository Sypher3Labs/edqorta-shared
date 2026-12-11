/**
 * Reference metrics measured from the products edQorta is benchmarked against.
 *
 * The X values were read live from x.com's computed styles (dark theme,
 * desktop) on 2026-12-10. They are reference only - edQorta's own values live
 * in tokens.json - but they settle design arguments: X runs ONE sans at 15/20
 * with a 13/16 meta line and a 40px post avatar, not a display serif.
 */
export interface TypeMetric {
  size: number;
  lineHeight: number;
  weight?: number;
}

export const referenceTypography = {
  x: {
    uiFont: 'OKXSans (single family, no display face)',
    body: { size: 15, lineHeight: 20, weight: 400 } satisfies TypeMetric,
    meta: { size: 13, lineHeight: 16 } satisfies TypeMetric,
    /** Inline verified check sizes measured in the name row. */
    verifiedBadgeInline: [15, 13],
  },
  instagram: {
    body: { size: 14, lineHeight: 18 } satisfies TypeMetric,
    sectionTitle: { size: 16, lineHeight: 20, weight: 600 } satisfies TypeMetric,
  },
} as const;

export const referenceLayout = {
  x: {
    headerHeight: 57,
    navItemHeight: 48,
    sidebarWidth: 232,
    feedColumnWidth: 598,
    postCardWidth: 566,
    postAvatar: 40,
  },
} as const;

export const referenceColor = {
  x: {
    darkBackground: '#000000',
    darkText: '#ffffff',
    darkSecondary: '#999999',
  },
} as const;
