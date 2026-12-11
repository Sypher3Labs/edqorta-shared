/**
 * Q Material v4 design tokens, typed.
 *
 * `tokens.json` is the single source of data (color roles for light and dark,
 * the type scale, spacing, radius and motion). This module gives that data
 * names, types and a resolver. Web, mobile and admin read the same values, so
 * a role means the same thing on every surface.
 *
 * Color: semantic roles only. Never a raw hex in a component. Where the two
 * apps disagreed, Q Material v4 decided, and the 2026-12-13 color research
 * TUNEs are already applied: `brandMark` is the mark green (never the UI
 * primary), and `info` is blue, distinct from success.
 */

import data from './tokens.json' with { type: 'json' };

/** Every semantic color role. Light and dark declare the same key set. */
export type ColorRole = keyof typeof data.color.light;

/** A color scheme. Dark is complete: invariant roles repeat the light value. */
export type ColorScheme = keyof typeof data.color;

/** A type role name from the Q Material v4 scale. */
export type TypeRole = keyof typeof data.type.scale;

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

export const spacing: Record<SpacingStep, number> = data.spacing;

export const radius: Record<RadiusRole, number> = data.radius;

export const motion: MotionTokens = data.motion;

/** The mark green. Logo and splash surface only, never the UI primary. */
export const brandMark = color.light.brandMark;

/** Resolve a semantic color for a scheme. Defaults to light. */
export function resolveColor(role: ColorRole, scheme: ColorScheme = 'light'): string {
  return color[scheme][role];
}
