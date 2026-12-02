import { z } from 'zod';

export const productionImageKindSchema = z.enum([
  'storyboard',
  'wardrobe',
  'makeupHair',
  'vehicle',
  'setDressing',
]);
export type ProductionImageKind = z.infer<typeof productionImageKindSchema>;
export const productionImageRequestSchema = z.object({
  description: z.string().trim().min(3).max(2000),
  /**
   * Optional surrounding context for the image (not stored on the record): e.g. a storyboard frame passes the whole
   * numbered scene so the model draws one consistent moment of it. Kept generous; it is prompt context, not a caption.
   */
  context: z.string().trim().max(8000).optional(),
  /**
   * Optional `data:image/png;base64,…` of an earlier image with the same framing, used as a visual reference so this
   * one stays consistent with it (e.g. a storyboard frame that reuses a previous frame's setup). Validated as a PNG.
   */
  referenceImage: z.string().max(25_000_000).optional(),
});
export type ProductionImageRequest = z.infer<
  typeof productionImageRequestSchema
>;
export interface ProductionImageResult {
  id: string;
  kind: ProductionImageKind;
  styleId: string;
  mimeType: 'image/png';
}
export interface ProductionImageRecord {
  id: string;
  description: string;
  styleId: string;
  characterId?: string;
}
export interface GeneratedImageCount {
  count: number;
}

/** The fixed, project-independent style id stamped on line-art storyboard frames. */
export const STORYBOARD_STYLE_ID = 'line-art';

/**
 * One SHOT's AI-generated storyboard, stored on the hidden Story entity's `fields.shotStoryboards`
 * keyed by shot id (`ShotJSON.id`). The PNG bytes live in object storage; `images` holds only the
 * metadata records. A shot has one or more frames — more only when its camera moves. This replaces
 * the former scene-level `SceneStoryboard`: storyboards now hang off shots, not scenes.
 */
export interface ShotStoryboard {
  /** Short caption for the shot's storyboard (defaults to the shot's label/heading). */
  caption?: string;
  /** The optional writer instructions this storyboard was generated with. */
  instructions?: string;
  /** One line-art frame per generated image (1..N; more when the camera moves). */
  images: ProductionImageRecord[];
}
