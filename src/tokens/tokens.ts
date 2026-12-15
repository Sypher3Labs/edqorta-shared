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

import data from './tokens.json' with { type: 'json' };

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
export const tokens = data;

export const color: ColorTokens = data.color;

export const typeScale: Record<TypeRole, TypeToken> = data.type.scale;

export const typeFamily: Record<TypeFamilyRole, string> = data.type.family;

export const typeWeights: Record<TypeWeightRole, number> = data.type.weight;

export const typeTracking: Record<TypeTrackingRole, string> = data.type.tracking;

/** Phone overrides. A role not listed keeps its desktop token. */
export const typeMobile: Partial<Record<TypeRole, TypeMobileToken>> = data.type.mobile;

export const spacing: Record<SpacingStep, number> = data.spacing;

export const radius: Record<RadiusRole, number> = data.radius;

export const motion: MotionTokens = data.motion;

/** The monochrome mark (ink in light, white in dark). Logo and splash only, never the UI primary. */
export const brandMark = color.light.brandMark;

/** Resolve a semantic color for a scheme. Defaults to light. */
export function resolveColor(role: ColorRole, scheme: ColorScheme = 'light'): string {
  return color[scheme][role];
}

/** Resolve a type role for a surface. Only the roles the guide names change on mobile. */
export function resolveType(role: TypeRole, surface: 'desktop' | 'mobile' = 'desktop'): TypeToken {
  const base = typeScale[role];
  const override = surface === 'mobile' ? typeMobile[role] : undefined;
  return override ? { ...base, ...override } : base;
}
