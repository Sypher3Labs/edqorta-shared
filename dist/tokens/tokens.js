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
 *
 * Typography: Inter for the whole product, UI and display, per the owner's
 * 2026-12-12 guide. `TypeRole` names the scale, `typeMobile` holds the phone
 * overrides and `resolveType` picks the right one for a surface. Tracking is
 * a px length, not em.
 */
import data from './tokens.json' with { type: 'json' };
/** The whole token document, exactly as shipped in tokens.json. */
export const tokens = data;
export const color = data.color;
export const typeScale = data.type.scale;
export const typeFamily = data.type.family;
export const typeWeights = data.type.weight;
export const typeTracking = data.type.tracking;
/** Phone overrides. A role not listed keeps its desktop token. */
export const typeMobile = data.type.mobile;
export const spacing = data.spacing;
export const radius = data.radius;
export const motion = data.motion;
/** The mark green. Logo and splash surface only, never the UI primary. */
export const brandMark = color.light.brandMark;
/** Resolve a semantic color for a scheme. Defaults to light. */
export function resolveColor(role, scheme = 'light') {
    return color[scheme][role];
}
/** Resolve a type role for a surface. Only the roles the guide names change on mobile. */
export function resolveType(role, surface = 'desktop') {
    const base = typeScale[role];
    const override = surface === 'mobile' ? typeMobile[role] : undefined;
    return override ? { ...base, ...override } : base;
}
