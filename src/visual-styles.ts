/**
 * Visual styles: the catalog of selectable visual "looks" a project can be stamped with, which the
 * image-generation routes read when drawing character/location/prop/storyboard/production images.
 * Served (unauthenticated) by `GET /api/v1/visual-styles`.
 */

/** A single selectable visual look. `id` is a stable API value stored on the project. */
export interface VisualStyle {
  id: string;
  name: string;
  description: string;
  /** URL of a sample image for this style, relative to the API origin (e.g. `/api/v1/visual-styles/<id>/sample`). */
  sampleImageUrl: string;
}

/** A named group of related visual styles. */
export interface VisualStyleGroup {
  id: string;
  name: string;
  styles: VisualStyle[];
}

/** Payload of `GET /api/v1/visual-styles`: every style, grouped. */
export interface VisualStylesResponse {
  groups: VisualStyleGroup[];
}
