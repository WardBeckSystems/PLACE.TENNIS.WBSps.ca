/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * TENNIS (SPORTS ▸ TENNIS): a centre court below an open sky. The court goes away into the screen, with the stands all
 * around. The listener is at the net (the ear of the umpire) and faces the far baseline.
 *
 *   where a position stands   Panned as in the ARENA, around the listener. The distance is how LATE it is heard (the
 *                             court and its stands 15 × 22 m at 343 m/s, max. approx. 65 ms; shown while it moves).
 *   how tall it stands        How loud (flat = OFF … +10 dB).
 *
 * Home positions: the two players behind the baselines, the umpire in the chair, four line judges, then the crowd.
 * The TAP mixes (PLACE.STAGE.WBSps.ca/rust/venues, /api/tennis) to wbs-tennis-mix. The rack, the faces and the hand are
 * the venue kit (src/modules/venue, with sport.ts, the common part of the sports). This file is the place.
 *
 * Why: the user asked for it (user, 2026-12-08: "I would like tennis").
 *
 * Why a separate file: each place is its own module repo. Used by: src/app.ts (TennisView).
 */

import { PlaceView } from '../../../../src/modules/venue/view';
import type { Draw, V3 } from '../../../../src/modules/venue/set';
import { sport, rect, line, listener, boxStands, type Size } from '../../../../src/modules/venue/sport';

/** The size of the place: drawing half sizes, centre and real metres. */
const S: Size = { A: 9, B: 13, ZC: 14, real: [15, 22] };
/** The scale: real metres → drawing metres (15 m across = 9). */
const K = S.A / 15;
/** The home positions, in pan coordinates. */
const HOME: [number, number][] = [
  [0, 0.62], [0, -0.62], [-0.55, 0], [0.55, 0.62], [-0.55, 0.62], [0.55, -0.62], [-0.55, -0.62], [0.6, 0.3],
  [-0.9, 0.3], [-0.9, -0.3], [0.9, 0.3], [0.9, -0.3], [-0.4, 0.88], [0.4, 0.88], [-0.4, -0.88], [0.4, -0.88],
];

/** The TENNIS place. Why: the venue kit draws and pans from it. */
export const TENNIS = sport(S, {
  key: 'tennis', name: 'TENNIS', camY: 13, z0: 12, hmax: 3, r: 0.42,
  fit: [[-S.A * 1.35, 0, S.ZC], [S.A * 1.35, 0, S.ZC], [0, 4, S.ZC + S.B * 1.3], [0, 0, S.ZC - S.B * 1.15]],
  home: (k) => HOME[k % 16],
  drawFloor: (d: Draw) => {
    const { poly, c } = d;
    // The stands, the surround, the court.
    boxStands(d, S, 1.08, 1.38, 5, 0.7);
    poly(rect(0, S.ZC, 2 * S.A * 1.04, 2 * S.B * 1.04), c.edge);
    poly(rect(0, S.ZC, 2 * S.A, 2 * S.B), '#3d6b52');
    const hw = 5.485 * K, sw = 4.115 * K, hl = 11.885 * K, sv = 6.4 * K, Z = S.ZC;
    poly(rect(0, Z, 2 * hw, 2 * hl), '#2f5f8f');
    // The lines: the doubles and singles sidelines, the baselines, the service boxes, the centre marks.
    const w = 'rgba(255,255,255,0.9)';
    line(d, rect(0, Z, 2 * hw, 2 * hl), w, 1.4, true);
    for (const x of [-sw, sw]) line(d, [[x, 0, Z - hl], [x, 0, Z + hl]], w, 1.2);
    for (const z of [-sv, sv]) line(d, [[-sw, 0, Z + z], [sw, 0, Z + z]], w, 1.2);
    line(d, [[0, 0, Z - sv], [0, 0, Z + sv]], w, 1.2);
    for (const z of [-hl, hl]) line(d, [[0, 0, Z + z], [0, 0, Z + z - Math.sign(z) * 0.25]], w, 1.2);
    // The net and its posts.
    const ny = 0.914 * K * 1.4, px = (hw + 0.914) * 1.0;
    poly([[-px, 0, Z], [px, 0, Z], [px, ny, Z], [-px, ny, Z]], 'rgba(20,20,20,0.55)', '#f4f4f4');
    for (const x of [-px, px]) line(d, [[x, 0, Z], [x, ny * 1.1, Z]], '#222', 2.5);
    // The chair of the umpire next to the net post.
    const ux = -(px + 0.9);
    const chair: V3[] = [[ux - 0.3, 0, Z], [ux + 0.3, 0, Z], [ux + 0.3, 1.6, Z], [ux - 0.3, 1.6, Z]];
    poly(chair, c.board, c.edge);
    listener(d, 0, Z, S.ZC + S.B * 1.06);
  },
});

/** The TENNIS view: the venue kit with this place. Why: src/app.ts builds it. */
export class TennisView extends PlaceView {
  constructor(el: HTMLElement) {
    super(el, TENNIS, 'M456 TENNIS: centre court, the listener at the net facing the far baseline. The angle round the listener is where it is heard from, how far away how late, how tall how loud. Drag a column to move it, drag its top (or the wheel) for its level');
  }
}
