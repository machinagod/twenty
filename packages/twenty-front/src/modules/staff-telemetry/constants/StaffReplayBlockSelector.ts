import { doNotTranslate } from 'twenty-shared/i18n';

// Left out of the replay altogether. Images are shown, except in masked areas.
export const STAFF_REPLAY_BLOCK_SELECTOR = doNotTranslate(
  'canvas, iframe, video, object, embed, .ph-no-capture, :is([data-ph-mask], .ph-mask) :is(img, picture, svg)',
);
