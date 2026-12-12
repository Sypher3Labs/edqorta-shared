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
export declare const referenceTypography: {
    readonly x: {
        readonly uiFont: "OKXSans (single family, no display face)";
        readonly body: {
            size: number;
            lineHeight: number;
            weight: number;
        };
        readonly meta: {
            size: number;
            lineHeight: number;
        };
        /** Inline verified check sizes measured in the name row. */
        readonly verifiedBadgeInline: readonly [15, 13];
    };
    readonly instagram: {
        readonly body: {
            size: number;
            lineHeight: number;
        };
        readonly sectionTitle: {
            size: number;
            lineHeight: number;
            weight: number;
        };
    };
};
export declare const referenceLayout: {
    readonly x: {
        readonly headerHeight: 57;
        readonly navItemHeight: 48;
        readonly sidebarWidth: 232;
        readonly feedColumnWidth: 598;
        readonly postCardWidth: 566;
        readonly postAvatar: 40;
    };
};
export declare const referenceColor: {
    readonly x: {
        readonly darkBackground: "#000000";
        readonly darkText: "#ffffff";
        readonly darkSecondary: "#999999";
    };
};
