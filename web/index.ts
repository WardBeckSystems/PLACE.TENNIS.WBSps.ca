/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * TENNIS (SPORTS ▸ TENNIS): a centre court below an open sky. The court goes away into the screen, with the stands all
 * around. The listener is at the net (the ear of the umpire) and faces the far baseline.
 *
 *   where a position stands   Panned as in the ARENA, around the listener. The distance is how LATE it is heard (the
 *                             court and its stands 15 × 22 m at 343 m/s, at most about 65 milliseconds; shown while it moves).
 *   how tall it stands        How loud (flat = OFF … +10 decibels).
 *
 * Home positions: the two players behind the baselines, the umpire in the chair, four line judges, then the crowd.
 * The TAP mixes (SUB MODULE - ENGINE.PLACE.WBSps.ca/rust/venues, /api/tennis) to wbs-tennis-mix. The rack, the faces and the hand are
 * the venue kit (src/modules/venue, with sport.ts, the common part of the sports). This file is the place.
 *
 * Why: the user asked for it (user, 2026-12-08: "I would like tennis").
 *
 * Why a separate file: each place is its own module repository. Used by: src/app.ts (TennisView).
 */

import { PlaceView } from '../../../../src/modules/venue/view';
import type { Draw, V3 } from '../../../../src/modules/venue/set';
import { sport, rectangle, line, listener, boxStands, type Size } from '../../../../src/modules/venue/sport';

/** The size of the place: drawing half sizes, centre and real metres. */
const SIZE: Size = { halfAcross: 9, halfAhead: 13, centreAhead: 14, real: [15, 22] };
/** The scale: real metres → drawing metres (15 m across = 9). */
const SCALE = SIZE.halfAcross / 15;
/** The home positions, in pan coordinates. */
const HOME: [number, number][] = [
  [0, 0.62], [0, -0.62], [-0.55, 0], [0.55, 0.62], [-0.55, 0.62], [0.55, -0.62], [-0.55, -0.62], [0.6, 0.3],
  [-0.9, 0.3], [-0.9, -0.3], [0.9, 0.3], [0.9, -0.3], [-0.4, 0.88], [0.4, 0.88], [-0.4, -0.88], [0.4, -0.88],
];

/** The TENNIS place. Why: the venue kit draws and pans from it. */
export const TENNIS = sport(SIZE, {
  key: 'tennis', name: 'TENNIS', cameraHeight: 13, cameraDepth: 12, hmax: 3, radius: 0.42,
  fit: [[-SIZE.halfAcross * 1.35, 0, SIZE.centreAhead], [SIZE.halfAcross * 1.35, 0, SIZE.centreAhead], [0, 4, SIZE.centreAhead + SIZE.halfAhead * 1.3], [0, 0, SIZE.centreAhead - SIZE.halfAhead * 1.15]],
  home: (positionIndex) => HOME[positionIndex % 16],
  drawFloor: (draw: Draw) => {
    const { polygon: polygon, colours: colours } = draw;
    // The stands, the surround, the court.
    boxStands(draw, SIZE, 1.08, 1.38, 5, 0.7);
    polygon(rectangle(0, SIZE.centreAhead, 2 * SIZE.halfAcross * 1.04, 2 * SIZE.halfAhead * 1.04), colours.edge);
    polygon(rectangle(0, SIZE.centreAhead, 2 * SIZE.halfAcross, 2 * SIZE.halfAhead), '#3d6b52');
    const halfWidth = 5.485 * SCALE, singlesHalfWidth = 4.115 * SCALE, halfLength = 11.885 * SCALE, serviceLine = 6.4 * SCALE, centreDepth = SIZE.centreAhead;
    polygon(rectangle(0, centreDepth, 2 * halfWidth, 2 * halfLength), '#2f5f8f');
    // The lines: the doubles and singles sidelines, the baselines, the service boxes, the centre marks.
    const white = 'rgba(255,255,255,0.9)';
    line(draw, rectangle(0, centreDepth, 2 * halfWidth, 2 * halfLength), white, 1.4, true);
    for (const sidelineAcross of [-singlesHalfWidth, singlesHalfWidth]) line(draw, [[sidelineAcross, 0, centreDepth - halfLength], [sidelineAcross, 0, centreDepth + halfLength]], white, 1.2);
    for (const serviceDepth of [-serviceLine, serviceLine]) line(draw, [[-singlesHalfWidth, 0, centreDepth + serviceDepth], [singlesHalfWidth, 0, centreDepth + serviceDepth]], white, 1.2);
    line(draw, [[0, 0, centreDepth - serviceLine], [0, 0, centreDepth + serviceLine]], white, 1.2);
    for (const baselineDepth of [-halfLength, halfLength]) line(draw, [[0, 0, centreDepth + baselineDepth], [0, 0, centreDepth + baselineDepth - Math.sign(baselineDepth) * 0.25]], white, 1.2);
    // The net and its posts.
    const netHeight = 0.914 * SCALE * 1.4, postAcross = (halfWidth + 0.914) * 1.0;
    polygon([[-postAcross, 0, centreDepth], [postAcross, 0, centreDepth], [postAcross, netHeight, centreDepth], [-postAcross, netHeight, centreDepth]], 'rgba(20,20,20,0.55)', '#f4f4f4');
    for (const across of [-postAcross, postAcross]) line(draw, [[across, 0, centreDepth], [across, netHeight * 1.1, centreDepth]], '#222', 2.5);
    // The chair of the umpire next to the net post.
    const umpireAcross = -(postAcross + 0.9);
    const chair: V3[] = [[umpireAcross - 0.3, 0, centreDepth], [umpireAcross + 0.3, 0, centreDepth], [umpireAcross + 0.3, 1.6, centreDepth], [umpireAcross - 0.3, 1.6, centreDepth]];
    polygon(chair, colours.board, colours.edge);
    listener(draw, 0, centreDepth, SIZE.centreAhead + SIZE.halfAhead * 1.06);
  },
});

/** The TENNIS view: the venue kit with this place. Why: src/app.ts builds it. */
export class TennisView extends PlaceView {
  constructor(element: HTMLElement) {
    super(element, TENNIS, 'M456 TENNIS: centre court, the listener at the net facing the far baseline. The angle round the listener is where it is heard from, how far away how late, how tall how loud. Drag a column to move it, drag its top (or the wheel) for its level');
  }
}
