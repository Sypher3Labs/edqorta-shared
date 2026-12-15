/**
 * Q Material v4 design tokens, typed.
 *
 * `tokens.json` is the single source of data (color roles for light and dark,
 * the type scale, spacing, radius and motion). This module gives that data
 * names, types and a resolver. Web, mobile and admin read the same values, so
 * a role means the same thing on every surface.
 *
 * Color: semantic roles only. Never a raw hex in a component. The identity
 * is monochrome (owner spec, 2026-12-15): black, white and neutral greys.
 * `brandMark` is a monochrome ink mark, `primary` is black in light and white
 * in dark, and semantic colour is reserved for real success, warning, danger
 * and info states.
 *
 * Typography: Inter for the whole product, UI and display, per the owner's
 * 2026-12-12 guide. `TypeRole` names the scale, `typeMobile` holds the phone
 * overrides and `resolveType` picks the right one for a surface. Tracking is
 * a px length, not em.
 */
import data from './tokens.json';
/** Every semantic color role. Light and dark declare the same key set. */
export type ColorRole = keyof typeof data.color.light;
/** A color scheme. Dark is complete: invariant roles repeat the light value. */
export type ColorScheme = keyof typeof data.color;
/** A type role name from the Q Material v4 scale. */
export type TypeRole = keyof typeof data.type.scale;
/** A type family: Inter for every product role, plus mono for code. */
export type TypeFamilyRole = keyof typeof data.type.family;
/** A font weight. 800 (heavy) is reserved for a rare hero. */
export type TypeWeightRole = keyof typeof data.type.weight;
/** A named letter-spacing step, in CSS px. */
export type TypeTrackingRole = keyof typeof data.type.tracking;
/** A step on the closed 4px spacing scale. */
export type SpacingStep = keyof typeof data.spacing;
/** A radius role. Nesting steps down exactly one level. */
export type RadiusRole = keyof typeof data.radius;
/** A named motion duration, in milliseconds. */
export type MotionDuration = keyof typeof data.motion.duration;
/** A motion easing curve. */
export type MotionEasing = keyof typeof data.motion.easing;
/** One type role: size, line height, weight and tracking. */
export interface TypeToken {
    size: number;
    lineHeight: number;
    weight: number;
    tracking: string;
}
/** A phone override for one type role: size and line height only. */
export interface TypeMobileToken {
    size: number;
    lineHeight: number;
}
export interface ColorTokens {
    light: Record<ColorRole, string>;
    dark: Record<ColorRole, string>;
}
export interface MotionTokens {
    duration: Record<MotionDuration, number>;
    easing: Record<MotionEasing, string>;
}
/** The whole token document, exactly as shipped in tokens.json. */
export declare const tokens: {
    $meta: {
        name: string;
        version: string;
        updated: string;
        source: string;
        colorResearch: string;
        typography: {
            guide: string;
            mapping: {
                displayLg: string;
                display: string;
                displaySm: string;
                headline: string;
                title: string;
                titleSm: string;
                body: string;
                bodyStrong: string;
                bodySm: string;
                button: string;
                nav: string;
                meta: string;
                micro: string;
                label: string;
                money: string;
                moneyLg: string;
            };
            mobile: string;
            tracking: string;
            fonts: string;
        };
        notes: string[];
    };
    color: {
        light: {
            canvas: string;
            canvasSubtle: string;
            canvasSunken: string;
            surface: string;
            surfaceRaised: string;
            surfaceSunken: string;
            surfaceInverse: string;
            scrim: string;
            ink: string;
            inkSecondary: string;
            inkMuted: string;
            inkPlaceholder: string;
            inkDisabled: string;
            inkInverse: string;
            inkOnPrimary: string;
            inkLink: string;
            line: string;
            lineSubtle: string;
            lineStrong: string;
            lineFocus: string;
            lineInverse: string;
            primary: string;
            primaryHover: string;
            primaryPressed: string;
            primarySoft: string;
            primarySoftHover: string;
            onPrimary: string;
            gold: string;
            goldStrong: string;
            goldSoft: string;
            onGold: string;
            success: string;
            successSoft: string;
            successLine: string;
            warning: string;
            warningSoft: string;
            warningLine: string;
            danger: string;
            dangerHover: string;
            dangerSoft: string;
            dangerLine: string;
            onDanger: string;
            info: string;
            infoSoft: string;
            infoLine: string;
            trustHigh: string;
            trustMid: string;
            trustLow: string;
            trustUnknown: string;
            trustTrack: string;
            moneyIn: string;
            moneyOut: string;
            moneyPending: string;
            moneyFee: string;
            avatarFallback: string;
            avatarFallbackInk: string;
            presence: string;
            skeleton: string;
            skeletonShine: string;
            selection: string;
            selectionInk: string;
            stateHover: string;
            statePressed: string;
            stateSelected: string;
            mediaScrim: string;
            inkOnMedia: string;
            lineOnMedia: string;
            authStage: string;
            callStage: string;
            callControl: string;
            callControlStrong: string;
            focus: string;
            focusContrast: string;
            brandMark: string;
        };
        dark: {
            canvas: string;
            canvasSubtle: string;
            canvasSunken: string;
            surface: string;
            surfaceRaised: string;
            surfaceSunken: string;
            surfaceInverse: string;
            scrim: string;
            ink: string;
            inkSecondary: string;
            inkMuted: string;
            inkPlaceholder: string;
            inkDisabled: string;
            inkInverse: string;
            inkOnPrimary: string;
            inkLink: string;
            line: string;
            lineSubtle: string;
            lineStrong: string;
            lineFocus: string;
            lineInverse: string;
            primary: string;
            primaryHover: string;
            primaryPressed: string;
            primarySoft: string;
            primarySoftHover: string;
            onPrimary: string;
            gold: string;
            goldStrong: string;
            goldSoft: string;
            onGold: string;
            success: string;
            successSoft: string;
            successLine: string;
            warning: string;
            warningSoft: string;
            warningLine: string;
            danger: string;
            dangerHover: string;
            dangerSoft: string;
            dangerLine: string;
            onDanger: string;
            info: string;
            infoSoft: string;
            infoLine: string;
            trustHigh: string;
            trustMid: string;
            trustLow: string;
            trustUnknown: string;
            trustTrack: string;
            moneyIn: string;
            moneyOut: string;
            moneyPending: string;
            moneyFee: string;
            avatarFallback: string;
            avatarFallbackInk: string;
            presence: string;
            skeleton: string;
            skeletonShine: string;
            selection: string;
            selectionInk: string;
            stateHover: string;
            statePressed: string;
            stateSelected: string;
            mediaScrim: string;
            inkOnMedia: string;
            lineOnMedia: string;
            authStage: string;
            callStage: string;
            callControl: string;
            callControlStrong: string;
            focus: string;
            focusContrast: string;
            brandMark: string;
        };
    };
    type: {
        family: {
            ui: string;
            uiFallback: string;
            display: string;
            displayFallback: string;
            mono: string;
        };
        weight: {
            regular: number;
            medium: number;
            semibold: number;
            bold: number;
            heavy: number;
        };
        tracking: {
            tight: string;
            snug: string;
            normal: string;
            wide: string;
        };
        scale: {
            micro: {
                size: number;
                lineHeight: number;
                weight: number;
                tracking: string;
            };
            meta: {
                size: number;
                lineHeight: number;
                weight: number;
                tracking: string;
            };
            label: {
                size: number;
                lineHeight: number;
                weight: number;
                tracking: string;
            };
            nav: {
                size: number;
                lineHeight: number;
                weight: number;
                tracking: string;
            };
            button: {
                size: number;
                lineHeight: number;
                weight: number;
                tracking: string;
            };
            bodySm: {
                size: number;
                lineHeight: number;
                weight: number;
                tracking: string;
            };
            body: {
                size: number;
                lineHeight: number;
                weight: number;
                tracking: string;
            };
            bodyStrong: {
                size: number;
                lineHeight: number;
                weight: number;
                tracking: string;
            };
            titleSm: {
                size: number;
                lineHeight: number;
                weight: number;
                tracking: string;
            };
            title: {
                size: number;
                lineHeight: number;
                weight: number;
                tracking: string;
            };
            headline: {
                size: number;
                lineHeight: number;
                weight: number;
                tracking: string;
            };
            displaySm: {
                size: number;
                lineHeight: number;
                weight: number;
                tracking: string;
            };
            display: {
                size: number;
                lineHeight: number;
                weight: number;
                tracking: string;
            };
            displayLg: {
                size: number;
                lineHeight: number;
                weight: number;
                tracking: string;
            };
            money: {
                size: number;
                lineHeight: number;
                weight: number;
                tracking: string;
            };
            moneyLg: {
                size: number;
                lineHeight: number;
                weight: number;
                tracking: string;
            };
        };
        mobile: {
            displayLg: {
                size: number;
                lineHeight: number;
            };
            display: {
                size: number;
                lineHeight: number;
            };
            displaySm: {
                size: number;
                lineHeight: number;
            };
            headline: {
                size: number;
                lineHeight: number;
            };
            titleSm: {
                size: number;
                lineHeight: number;
            };
            body: {
                size: number;
                lineHeight: number;
            };
            bodySm: {
                size: number;
                lineHeight: number;
            };
            meta: {
                size: number;
                lineHeight: number;
            };
        };
    };
    spacing: {
        "0": number;
        "1": number;
        "2": number;
        "3": number;
        "4": number;
        "5": number;
        "6": number;
        "8": number;
        "10": number;
        "12": number;
        "16": number;
        "20": number;
        "24": number;
        "0-5": number;
    };
    radius: {
        tag: number;
        field: number;
        card: number;
        sheet: number;
        pill: number;
    };
    motion: {
        duration: {
            instant: number;
            fast: number;
            base: number;
            slow: number;
            sheet: number;
            press: number;
            toastIn: number;
            toastOut: number;
            sheetIn: number;
            sheetOut: number;
        };
        easing: {
            standard: string;
            enter: string;
            exit: string;
        };
    };
};
export declare const color: ColorTokens;
export declare const typeScale: Record<TypeRole, TypeToken>;
export declare const typeFamily: Record<TypeFamilyRole, string>;
export declare const typeWeights: Record<TypeWeightRole, number>;
export declare const typeTracking: Record<TypeTrackingRole, string>;
/** Phone overrides. A role not listed keeps its desktop token. */
export declare const typeMobile: Partial<Record<TypeRole, TypeMobileToken>>;
export declare const spacing: Record<SpacingStep, number>;
export declare const radius: Record<RadiusRole, number>;
export declare const motion: MotionTokens;
/** The monochrome mark (ink in light, white in dark). Logo and splash only, never the UI primary. */
export declare const brandMark: string;
/** Resolve a semantic color for a scheme. Defaults to light. */
export declare function resolveColor(role: ColorRole, scheme?: ColorScheme): string;
/** Resolve a type role for a surface. Only the roles the guide names change on mobile. */
export declare function resolveType(role: TypeRole, surface?: 'desktop' | 'mobile'): TypeToken;
