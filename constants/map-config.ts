/**
 * Default map configuration constants — Doha Pulse.
 *
 * Center: Doha, Qatar. The whole product is one city, so the default view
 * frames Doha at a zoom where the districts read at a glance.
 */

import type { MapConfig } from '@/types/map';

/**
 * Default map configuration
 * Center: Doha Corniche [25.2854, 51.5310]
 */
export const DEFAULT_MAP_CONFIG: MapConfig = {
  defaultCenter: [25.2854, 51.531],
  defaultZoom: 12,
  minZoom: 10,
  maxZoom: 18,
  zoomControl: false, // Using custom controls in dock
  attributionControl: true,
};

/**
 * Map animation duration in milliseconds
 */
export const MAP_ANIMATION_DURATION = 500;

/**
 * Default map container height
 */
export const DEFAULT_MAP_HEIGHT = '100vh';
