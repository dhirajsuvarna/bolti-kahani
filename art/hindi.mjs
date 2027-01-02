// The scenes for the newer Hindi stories, drawn with the characters in art.mjs.
// After a change, run: node tools/make-scenes.mjs
import { at, backgrounds, characters, el, flowers, ln, moon, pa, rain, puddle, re, say, star, sun, things, win } from './art.mjs';
const { uma, deer, elephant, nani, butterfly, mouse, farmer, amrita, bull, mynah, crow, peacock, monkey, parrot, tiger, cat, donkey } = characters;
const { tree, bush, flower, sweet, house, cloud, bananas, drum } = things;
const { eve, day, room, jungle } = backgrounds;

// Story 6: hide and seek in the evening.
const garden = eve + `<g id="low-sun">${el(690, 90, 40, 40, '#ff9a4d')}</g>`;
/** Grass tall enough to hide a deer. Its middle is at x and its roots at y. */
const tallGrass = (x, y, size = 1) =>
  at(x, y, size, `<g id="grass">${Array.from({ length: 23 }, (_, i) => {
    const from = (i - 11) * 10;
    const tip = from * 1.25 + (i % 3 - 1) * 9;
    const height = 118 + ((i * 37) % 30);
    return pa(`M${from - 9} 0Q${from - 4} ${-height * 0.6} ${tip} ${-height}Q${from + 10} ${-height * 0.5} ${from + 9} 0z`, ['#3d7a3a', '#4f9245', '#64a64f'][i % 3]);
  }).join('')}</g>`);
/** Uma with her hands over her eyes. */
const counting = (x, y, size) =>
  at(x, y, size, `<g id="counter">${uma({ l: 20, r: 20, m: '' })}<g id="hands">${ln('M-20 -108L-42 -128L-20 -152M20 -108L42 -128L20 -152', '#b9744a', 15)}${el(-16, -155, 13, 12, '#b9744a')}${el(16, -155, 13, 12, '#b9744a')}</g></g>`);
/** The elephant from behind, with his head pushed into something on his right. */
const bentElephant = (x, y, size) =>
  at(x, y, size, `<g id="back">${ln('M-78 -100Q-104 -86 -96 -56', '#8fa3b8', 8)}${pa('M-101 -60Q-106 -40 -95 -34Q-84 -42 -90 -60z', '#5d7186')}${[-44, 30].map((a) => ln(`M${a} -44V-10`, '#8296ab', 34) + el(a + 2, -6, 21, 8, '#e9eef2')).join('')}${el(0, -92, 84, 62, '#8fa3b8')}${el(-14, -112, 50, 30, '#a3b5c8')}${ln('M-60 -60Q-40 -40 -10 -40', '#7d92a8', 4)}</g>`);
const leafOn = (x, y, turn) => `<g transform="translate(${x} ${y}) rotate(${turn})">${pa('M-16 0Q0 -14 16 0Q0 14 -16 0z', '#3d9440')}</g>`;
const found = (x, y, size) =>
  at(x, y, size, `<g id="found">${elephant({ l: 120, r: 120 })}${leafOn(-18, -208, 30)}${leafOn(14, -212, -25)}${leafOn(44, -192, 50)}</g>`);
const meadow = flowers([[40, 378, '#fff'], [330, 390, '#ff7bac'], [760, 384, '#fff']]);

// Story 9: a puri that swells like a balloon.
const puri = (r = 46) => `${el(0, 0, r, r * 0.86, '#d98f2e')}${el(0, -r * 0.05, r * 0.93, r * 0.78, '#f2b650')}${el(-r * 0.3, -r * 0.35, r * 0.34, r * 0.2, '#ffd98a')}${el(r * 0.35, r * 0.2, r * 0.12, r * 0.08, '#d98f2e')}${el(-r * 0.1, r * 0.4, r * 0.1, r * 0.06, '#d98f2e')}${el(r * 0.1, -r * 0.3, r * 0.08, r * 0.05, '#d98f2e')}`;
const steam = (x, y) => at(x, y, 1, `<g id="steam">${ln('M-24 0q-12 -18 0 -34t0 -34M4 -6q-12 -18 0 -34t0 -34M30 0q-12 -18 0 -34t0 -34', '#c9b58f', 6, 'opacity=".7"')}</g>`);
const window9 = win(70, 50) + `<g id="morning">${el(135, 110, 26, 26, '#ffd23e')}</g>` + ln('M135 50v110M70 105h130', '#8a4f2a', 6);
const stove = (x, y, size) =>
  at(x, y, size, `${re(-120, -96, 240, 96, '#8d93a6', 8)}${re(-120, -96, 240, 14, '#4b4f60', 6)}${[-70, 0, 70].map((k) => el(k, -42, 13, 13, '#e8eaf0')).join('')}<g id="fire">${[-30, 0, 30].map((k) => pa(`M${k - 11} -96q0 -16 11 -26q11 10 11 26z`, '#ff8a1f')).join('')}</g>${pa('M-78 -138Q-70 -106 0 -106Q70 -106 78 -138z', '#2b2f3a')}${ln('M78 -136L140 -150', '#2b2f3a', 13)}${el(0, -138, 78, 13, '#454b5c')}${el(0, -137, 68, 9, '#e0a53a')}`);
const inPan = (x, y, size) => at(x, y, size, `<g id="puri">${puri()}</g>`);
const ride = (x, y, size, pose, bitten) =>
  at(x, y, size, `<g id="ride"><g id="balloon">${puri(80)}${bitten ? `<g id="bite" style="opacity:0">${el(74, -40, 30, 30, '#bfe8f7')}${el(50, -62, 18, 18, '#bfe8f7')}</g>` : ''}</g>${at(0, -58, 0.62, mouse(pose))}</g>`);
const plateOfPuris = (x, y) => at(x, y, 1, `<g id="plate">${el(0, 8, 56, 12, '#d5d8e2')}${at(-20, -6, 0.5, puri())}${at(20, -6, 0.5, puri())}${at(0, -22, 0.5, puri())}</g>`);

// Story 11: a farmer's field of white radishes.
const radish = (x, y, s = 1) =>
  at(x, y, s, `<g data-name="radish">${pa('M-15 -2Q-15 -26 0 -26Q15 -26 15 -2z', '#fff')}${pa('M-12 -12Q0 -6 12 -12', '#f3d9e6')}${[-34, 0, 34].map((a) => `<g transform="translate(0 -24) rotate(${a})">${pa('M0 0Q-15 -26 0 -50Q15 -26 0 0z', '#3d9440')}</g>`).join('')}</g>`);
const hole = (x, y) => el(x, y, 20, 6, '#5d3d22');
const soil = (colour = '#9b6a3c', line = '#7f5229') => pa('M0 352Q400 330 800 346V400H0z', colour) + ln('M0 372Q400 352 800 366M0 392Q400 374 800 386', line, 4);
const field = (x0 = 400) => [0, 1, 2, 3, 4].map((i) => [x0 + i * 78, 370 + (i % 2) * 14]);
const night = re(0, 0, 800, 400, '#2b3672') + [[80, 60], [200, 120], [330, 50], [450, 100], [720, 60], [620, 150]].map((p) => star(...p, 4)).join('') + pa('M0 290Q180 210 400 270T800 240V400H0z', '#35586b') + pa('M0 335Q220 300 430 328T800 318V400H0z', '#2c4f4a');
/** A background of several parts. Its name lets the stage repeat all of it at both sides of a wide window. */
const place = (...parts) => `<g data-name="day">${parts.join('')}</g>`;
const farm = place(day, soil());
const nightFarm = place(night, soil('#4d3c34', '#3a2c27'));
const hoe = (x, y) => at(x, y, 1, `<g id="hoe">${ln('M0 0L46 110', '#8a5a2a', 9)}${pa('M30 104L68 96L74 122L44 124z', '#8d93a6')}</g>`);
const haystack = (x, y, s) => at(x, y, s, `<g id="hay">${pa('M-110 0Q-104 -130 0 -150Q104 -130 110 0z', '#e8b93f')}${ln('M-70 -20L-50 -70M-30 -30L-20 -110M20 -24L16 -90M60 -18L44 -84M-90 -10L-76 -44M88 -10L78 -50', '#c8952a', 6)}</g>`);
const waterPot = (x, y) => at(x, y, 1, `<g id="pot">${pa('M-26 -34Q-44 -6 -24 8H24Q44 -6 26 -34z', '#c9622f')}${el(0, -35, 28, 8, '#8f3f1a')}${ln('M-28 -36Q0 -24 28 -36', '#e07a40', 5)}</g>`);

// Story 12: one cloud that keeps changing shape over Amrita's flat roof.
const roof12 = (sky = '#a9dcf5') =>
  `<g id="day-1" data-name="day">${re(0, 0, 800, 400, sky)}${re(0, 318, 800, 82, '#e2a878')}${re(0, 290, 800, 30, '#c97b4a')}${Array.from({ length: 16 }, (_, i) => re(i * 50 + 8, 297, 34, 15, '#b5683a', 3)).join('')}</g>`;
const puffs = (list, c) => list.map((e) => el(...e, c)).join('');
const shape = (id, x, y, s, g) => at(x, y, s, `<g id="${id}">${g}</g>`);
const SHADE = '#cfe3ef';
const cloudElephant =
  puffs([[-50, 0, 62, 48], [10, -8, 60, 50], [-90, 6, 34, 36], [78, -30, 46, 42], [-74, 52, 20, 34], [-24, 54, 20, 34], [30, 54, 20, 34]], '#fff') +
  `<g id="trunk">${ln('M112 -28Q150 -6 142 36Q138 62 160 62', '#fff', 24)}</g>` + el(56, -26, 28, 34, SHADE) + el(96, -42, 5, 6, '#5d7186') + ln('M-122 0Q-142 10 -136 36', '#fff', 10);
const cloudFish = puffs([[0, 0, 78, 46], [-34, -12, 48, 38], [36, -8, 50, 36], [0, 18, 60, 32]], '#fff') + puffs([[-106, -28, 28, 24], [-106, 28, 28, 24], [-84, 0, 24, 20], [-4, -46, 30, 18]], '#fff') + el(48, -10, 7, 8, '#5d7186') + ln('M66 16q10 2 16 -6M-10 -18q18 18 0 38', SHADE, 7);
const cloudDeer = puffs([[-20, 6, 66, 34], [-66, 0, 30, 28], [36, 0, 34, 28], [92, -58, 30, 22], [112, -50, 20, 14]], '#fff') + ln('M44 -6L78 -50M-66 22L-96 66M-40 26L-52 74M20 26L44 68M44 18L84 50', '#fff', 17) + ln('M82 -76Q74 -104 54 -114M70 -102l-22 2M98 -76Q104 -104 124 -114M108 -102l22 4', '#fff', 9) + el(98, -60, 4.5, 5.5, '#5d7186') + ln('M-92 -12l-16 -14', '#fff', 13);
const DARK = '#56617a';
const cloudTiger =
  puffs([[0, 0, 96, 78], [-64, 34, 56, 40], [64, 34, 56, 40], [0, 54, 84, 36], [-70, -66, 30, 28], [70, -66, 30, 28]], DARK) + puffs([[-70, -66, 15, 14], [70, -66, 15, 14]], '#39425a') +
  ln('M0 -74v28M-24 -70l6 24M24 -70l-6 24M-96 -4h32M-94 20h30M96 -4h-32M94 20h-30', '#39425a', 11) + puffs([[-34, -18, 13, 15], [34, -18, 13, 15]], '#ffe08a') + puffs([[-32, -16, 5, 8], [36, -16, 5, 8]], '#20263a') + pa('M-14 12H14L0 26z', '#20263a') +
  `<g id="jaws">${pa('M-36 36Q0 50 36 36Q28 78 0 78Q-28 78 -36 36z', '#20263a')}${pa('M-26 40l7 14l7 -11zM26 40l-7 14l-7 -11z', '#fff')}</g>`;
const plain = (c = '#fff') => puffs([[-60, 0, 48, 34], [60, 2, 50, 34], [0, -20, 58, 50], [-20, 12, 80, 30], [30, 14, 70, 28]], c);
const girls = (u = { l: 20, r: 130 }, a = { l: 20, r: 130 }) => at(250, 388, 1.05, uma(u)) + at(110, 388, 1.05, amrita(a));

// Story 15: muddy footprints in a clean house.
const MUD = '#7a4b28';
const print = (x, y, turn, flip = 1) => `<g data-name="print"><g transform="translate(${x} ${y}) rotate(${turn}) scale(${flip} 1)">${el(0, 0, 17, 8, MUD)}${el(21, 1, 8, 6, MUD)}${[[27, -8], [32, -3], [33, 3]].map((p) => el(...p, 3.6, 3, MUD)).join('')}</g></g>`;
const prints = (list, flip) => list.map(([x, y]) => print(x, y, -4, flip)).join('');
const broom = (x, y) => at(x, y, 1, `<g id="broom">${ln('M0 0L34 96', '#8a5a2a', 9)}${pa('M22 90L52 80L78 124L24 134z', '#e8b93f')}${ln('M34 96L40 128M44 92L60 124', '#c8952a', 4)}</g>`);
const glass = (x, y) => at(x, y, 1, `<g id="glass">${ln('M0 0L16 -22', '#8a5a2a', 9)}<circle cx="28" cy="-40" r="23" fill="#e8f8ff" fill-opacity=".6" stroke="#4b4f60" stroke-width="7"/></g>`);
const sparks = (x, y, c = '#fff') => at(x, y, 1, `<g id="sparks">${star(-44, -6, 7, c)}${star(4, -24, 9, c)}${star(48, -4, 7, c)}</g>`);
const wetWindow = win(560, 50, '#8fb0c4') + `<g id="drops">${[[585, 70], [610, 92], [640, 74], [668, 100], [597, 128], [650, 132]].map(([x, y]) => el(x, y, 4, 7, '#dff3ff')).join('')}</g>` + ln('M625 50v110M560 105h130', '#8a4f2a', 6);
const wetGarden = day + sun(90, 75) + puddle(420, 388, 60);
const muddyFeet = (x, y, s) => at(x, y, s, `<g id="mud">${el(-20, -4, 18, 10, MUD)}${el(20, -4, 18, 10, MUD)}${el(-27, -18, 6, 5, MUD)}${el(16, -22, 6, 6, MUD)}${el(26, -14, 5, 4, MUD)}</g>`);

// Story 18: a drum in the night.
const nightRoom = backgrounds['night-room'];
const nightHills = place(night);
const clockAtNine = at(650, 100, 1, `<g id="clock">${el(0, 0, 48, 48, '#fff')}<circle cx="0" cy="0" r="48" fill="none" stroke="#d6336c" stroke-width="8"/>${[0, 90, 180, 270].map((a) => `<g transform="rotate(${a})">${ln('M0 -40v7', '#2b1a12', 4)}</g>`).join('')}${ln('M0 0V-30M0 0H-22', '#2b1a12', 6)}${el(0, 0, 4, 4, '#2b1a12')}</g>`);
const nightWindow = (x, y) => win(x, y, '#1d2550') + star(x + 30, y + 30, 4) + star(x + 50, y + 85, 4) + moon(x + 95, y + 40, 0.4) + ln(`M${x + 65} ${y}v110M${x} ${y + 55}h130`, '#8a4f2a', 6);
const bedBack = re(140, 215, 22, 165, '#8a4f2a', 6) + re(150, 318, 350, 40, '#b06a38', 6) + re(488, 275, 20, 105, '#8a4f2a', 6) + `${el(215, 300, 52, 24, '#fff')}`;
const blanket = (d) => `<g id="blanket">${pa(d, '#3a8fd0')}${[[330, 320], [390, 330], [440, 318]].map((p) => el(...p, 8, 8, '#ffd23e')).join('')}</g>`;
const bigDrum = (x, y, s) => at(x, y, s, `<g id="dhol">${drum}</g>`);
const beats = (x, y) => at(x, y, 1, `<g id="beats">${ln('M-118 -46l-30 -14M-128 0h-34M118 -46l30 -14M128 0h34M-60 -92l-14 -28M60 -92l14 -28', '#ffe08a', 8)}</g>`);
const square = place(night, el(400, 388, 420, 52, '#8a7a86'), at(90, 330, 0.9, house), at(720, 326, 0.9, house));
const daySquare = place(day, el(400, 388, 420, 52, '#e6cfa0'), at(90, 330, 0.9, house), at(720, 326, 0.9, house));
const sticks = (x, y) => at(x, y, 1, `<g id="sticks">${ln('M-44 0L-16 44', '#e8c28a', 8)}${ln('M44 0L16 44', '#e8c28a', 8)}${el(-16, 44, 7, 7, '#e3342f')}${el(16, 44, 7, 7, '#e3342f')}</g>`);

// Story 20: an egg beside the village well.
const eggShape = (c = '#fffaf0', d = '#e6dcc6') => `${pa('M0 -42Q30 -38 30 2Q28 32 0 32Q-28 32 -30 2Q-30 -38 0 -42z', d)}${pa('M-2 -40Q24 -36 24 0Q22 28 -2 28Q-27 28 -28 0Q-28 -36 -2 -40z', c)}`;
const egg = (x, y, s, id = 'egg') => at(x, y, s, `<g id="${id}">${eggShape()}</g>`);
const well = (x, y, s) =>
  at(x, y, s, `${ln('M-70 -60V-190M70 -60V-190', '#8a5a2a', 12)}${pa('M-104 -182L0 -244L104 -182z', '#d9482b')}${ln('M-70 -168H70', '#8a5a2a', 8)}${ln('M10 -168V-96', '#e8d3a8', 4)}${re(-6, -100, 32, 26, '#8a5a2a', 5)}${re(-88, -72, 176, 72, '#9a9f98', 10)}${re(-96, -82, 192, 18, '#b9beb6', 8)}${ln('M-88 -38H88M-44 -64V-38M34 -64V-38M-10 -38V-4M62 -38V-4M-64 -38V-4', '#7f847d', 4)}`);
const village = place(day, at(60, 318, 0.42, house), at(180, 306, 0.34, house), at(735, 316, 0.42, house));
const villageEve = place(eve, at(60, 318, 0.42, house), at(180, 306, 0.34, house), at(735, 316, 0.42, house));
const tuft = (x, y, side) => at(x, y, 1, `<g id="tuft-${side}">${[-22, -11, 0, 11, 22].map((k, i) => ln(`M${k * 0.6} 0Q${k} -26 ${k * 1.5} ${-44 - (i % 2) * 12}`, i % 2 ? '#3d8f45' : '#57b04a', 8)).join('')}</g>`);
const cap = (x, y, s) => at(x, y, s, `<g id="cap">${pa('M-58 -34Q-66 34 -34 38H34Q66 34 58 -34z', '#d6336c')}${[-38, -19, 0, 19, 38].map((k) => ln(`M${k * 1.1} -14L${k * 0.9} 32`, '#f2779f', 4)).join('')}${re(-64, -42, 128, 20, '#ffd23e', 9)}${el(0, 44, 11, 11, '#ffd23e')}</g>`);
/** The egg as it hatches. Each step is its own group, so that it can appear in turn. */
const hatching = (x, y, s) =>
  at(x, y, s, `<g id="egg">${eggShape()}<g id="crack">${ln('M-27 -6L-16 -14L-7 -3L4 -15L13 -4L26 -12', '#8a7a5c', 3)}</g><g id="peek">${pa('M-22 -8L-15 -17L-7 -7L3 -18L12 -7L22 -14Q24 8 0 10Q-22 8 -22 -8z', '#3fae4c')}<g id="eyes">${el(-8, -4, 5, 6, '#fff')}${el(8, -4, 5, 6, '#fff')}${el(-7, -3, 2.5, 3.4, '#1c100b')}${el(9, -3, 2.5, 3.4, '#1c100b')}</g><g id="beak">${pa('M-6 1Q0 -5 6 1L0 13z', '#e3342f')}</g></g></g>`);
const shells = (x, y) => at(x, y, 1, `<g id="shells">${pa('M-40 0Q-42 26 -14 28Q12 26 12 2L2 10L-8 -2L-18 10L-29 -2z', '#fffaf0')}${pa('M30 26Q34 0 54 4Q70 10 66 28z', '#f1e8d3')}</g>`);

// Story 21: something long in the grass.
const forest = (...more) => place(jungle, at(70, 325, 1.05, tree()), at(745, 320, 1.1, tree('#57b04a', '#3b8a3b')), ...more);
/** A striped tail. Its tip is at x, y and it runs to the right. */
const longTail = (x, y, s = 1) =>
  at(x, y, s, `<g id="tail">${ln('M0 0Q40 -46 84 -14T170 -18T250 -30', '#f58a1f', 21)}${ln('M34 -28l8 16M66 -32l-3 18M98 -14l10 -15M134 2l4 -19M172 -28l-5 18M206 -38l-4 18', '#2b1a12', 8)}${ln('M0 0Q5 -8 12 -14', '#2b1a12', 23)}</g>`);
const shade = `<g id="shade">${[[250, 372, 90], [470, 384, 110], [610, 366, 80]].map(([x, y, w]) => el(x, y, w, 12, '#3b8a3b', 'opacity=".55"')).join('')}</g>`;

// Story 23: ten laddus and one small fly.
const laddu = (x, y, s = 1) => `<g data-name="laddu-spot"><g transform="translate(${x} ${y})"><g data-name="laddu">${el(0, 0, 19 * s, 18 * s, '#e8861a')}${el(-1, -1.5, 17 * s, 16 * s, '#ffa632')}${[[-7, -6], [5, -8], [8, 3], [-3, 5], [-10, 3], [1, -1]].map(([a, b]) => el(a * s, b * s, 2 * s, 1.8 * s, '#d9741a')).join('')}</g></g></g>`;
/** Four, three, two and one: ten in all. The last one is the biggest. */
const pile = (x, y, s = 1) => [[-51, 0], [-17, 0], [17, 0], [51, 0], [-34, -28], [0, -28], [34, -28], [-17, -56], [17, -56], [0, -88]].map(([a, b], i) => laddu(x + a * s, y + b * s, (i === 9 ? 1.25 : 1) * s)).join('');
const plate23 = (x, y) => at(x, y, 1, `<g id="plate">${el(0, 6, 104, 15, '#b9c0cc')}${el(0, 2, 96, 12, '#dfe3ea')}</g>`);
const table = re(290, 290, 300, 16, '#8a4f2a', 5) + re(312, 300, 14, 84, '#8a4f2a') + re(554, 300, 14, 84, '#8a4f2a');
const housefly = (x, y, s) =>
  at(x, y, s, `<g id="fly"><g id="wings">${el(-9, -17, 9, 16, '#e4f5fc', 'stroke="#8fb0c4" stroke-width="2" transform="rotate(-28 -9 -17)"')}${el(9, -17, 9, 16, '#e4f5fc', 'stroke="#8fb0c4" stroke-width="2" transform="rotate(28 9 -17)"')}</g>${ln('M-8 10l-6 9M0 12v9M8 10l6 9', '#3a3f4e', 3)}${el(0, 2, 15, 12, '#4b5264')}${el(-7, -4, 7.5, 8.5, '#e3342f')}${el(7, -4, 7.5, 8.5, '#e3342f')}${el(-5, -5, 2.5, 3, '#fff')}${el(9, -5, 2.5, 3, '#fff')}${ln('M-4 7q4 4 8 0', '#fff', 2.5)}</g>`);
const openDoor = re(640, 70, 150, 252, '#8a4f2a', 6) + re(654, 84, 122, 238, '#bfe8f7') + pa('M654 262Q710 236 776 256V322H654z', '#6cbf4b');
const kitchen = place(room);
const window23 = win(70, 50) + ln('M135 50v110M70 105h130', '#8a4f2a', 6);
const bigLeaf = (x, y, s) => at(x, y, s, `<g id="leaf">${pa('M-150 0Q-60 -44 120 -18Q160 -8 170 4Q60 44 -150 0z', '#c3e06a', 'stroke="#7fa832" stroke-width="4"')}${ln('M-176 -4Q0 -2 150 2M-70 -4l34 -18M-70 -4l34 16M0 -2l34 -20M0 -2l34 20M64 0l28 -14M64 0l28 14', '#7fa832', 4)}</g>`);
const underTree = day + sun(90, 75) + at(640, 345, 1.45, tree());

export const icons = {
  fly: housefly(100, 108, 3.4),
  egg: at(100, 108, 2, eggShape()),
  snake: ln('M22 150Q60 90 100 140T168 96', '#57b04a', 22) + el(170, 84, 20, 16, '#57b04a') + el(176, 80, 3.5, 4.5, '#2b1a12') + ln('M189 86l14 4', '#e3342f', 4),
  tail: at(8, 130, 0.72, longTail(0, 0)),
    foot: at(60, 120, 2.2, print(0, 0, -20)) + at(120, 70, 2.2, print(0, 0, -20)),  radish: at(100, 130, 2.1, radish(0, 0)), water: at(100, 120, 2, waterPot(0, 0)), butterfly: at(100, 104, 2.5, butterfly()), puri: at(100, 100, 1.7, puri()) };
export const scenes = {
  'day-09': [
    room + window9 + stove(510, 384, 1.15) + steam(510, 205) + inPan(510, 226, 0.9) + at(290, 384, 1.12, nani({ l: 20, r: 80 })),
    room + window9 + stove(480, 390, 1.5) + inPan(480, 178, 1.3) + at(210, 384, 1.12, uma({ l: 20, r: 95 })),
    room + window9 + stove(430, 384, 1.15) + inPan(430, 100, 1.7) + at(660, 384, 0.72, mouse({ l: 120, r: 120 })) + at(190, 384, 1.1, uma({ l: 130, r: 130 })),
    day + sun(700, 80) + `<g id="sky-1">${at(150, 100, 1, cloud('#fff'))}</g><g id="sky-2">${at(640, 200, 0.8, cloud('#fff'))}</g>` + at(130, 385, 0.55, house) + ride(400, 262, 1.1, { l: 150, r: 150 }),
    day + sun(700, 80) + `<g id="sky-1">${at(150, 130, 1, cloud('#fff'))}</g>` + at(650, 385, 0.55, house) + ride(400, 262, 1.1, { l: 60, r: 60, m: '' }, 1),
    day + sun(90, 75) + at(690, 340, 1, house) + at(230, 388, 2.4, flower('#ff5a8a')) + at(230, 262, 0.62, mouse({ l: 60, r: 60 })) + at(480, 384, 1.1, nani({ l: 92, r: 25 })) + plateOfPuris(375, 262),
  ],
  'day-11': [
    farm + sun(700, 75) + field().map((p) => radish(...p)).join('') + at(230, 384, 1.05, farmer({ l: 20, r: 60 })) + hoe(296, 268),
    nightFarm + `<g id="moonrise">${moon(560, 80, 0.9)}</g>` + at(250, 384, 1.1, deer({ l: 30, r: 60 })) + field(390).map((p) => radish(...p)).join(''),
    farm + sun(110, 80) + field().map((p) => hole(...p)).join('') + at(230, 384, 1.1, farmer({ l: 120, r: 120 })),
    farm + sun(110, 80) + at(560, 384, 1.05, deer({ l: 20, r: 20, m: 'scared' })) + haystack(600, 388, 1.3) + at(200, 384, 1.05, farmer({ l: 20, r: 70 })),
    farm + sun(690, 75) + at(300, 384, 1.1, farmer({ l: 20, r: 100 })) + at(465, 384, 1.05, deer({ l: 20, r: 20, m: '' })),
    farm + sun(110, 75) + at(150, 384, 1, farmer({ l: 20, r: 60 })) + at(310, 384, 1, deer({ l: 20, r: 92 })) + waterPot(392, 282) + [...field(450), [500, 394], [655, 394], [760, 394]].map((p) => radish(...p)).join(''),
  ],
  'day-12': [
    roof12() + sun(700, 75) + shape('puff', 480, 150, 1.1, plain()) + girls(),
    roof12() + sun(90, 75) + shape('puff', 530, 150, 1.1, plain()) + shape('elephant', 530, 150, 1.25, cloudElephant) + girls(),
    roof12() + sun(90, 75) + shape('elephant', 530, 150, 1.25, cloudElephant) + shape('fish', 530, 155, 1.35, cloudFish) + girls(),
    roof12() + sun(90, 75) + shape('fish', 530, 155, 1.35, cloudFish) + shape('deer', 520, 175, 1.3, cloudDeer) + girls(),
    roof12('#93b6cc') + shape('puff', 530, 150, 1.5, plain(DARK)) + shape('tiger', 530, 145, 1.35, cloudTiger) + girls({ l: 60, r: 60, m: '' }, { l: 110, r: 110, m: 'scared' }),
    roof12('#8fb0c4') + shape('tiger', 530, 130, 1.2, cloudTiger) + rain + `<g id="pools">${puddle(200, 388, 110)}${puddle(470, 372, 90)}${puddle(660, 390, 120)}${puddle(360, 392, 70)}</g>` + girls({ l: 150, r: 120, k: 1 }, { l: 120, r: 150, k: 1 }),
  ],
  'day-15': [
    room + wetWindow + at(300, 384, 1.1, nani({ l: 20, r: 70 })) + broom(374, 268) + sparks(560, 372),
    room + wetWindow + prints([[690, 384], [620, 362], [550, 384], [480, 362], [410, 384]], -1) + at(270, 378, 1.1, nani({ l: 50, r: 50, m: 'scared' })) + at(120, 384, 1.05, uma({ l: 20, r: 60, m: '' })),
    wetGarden + at(210, 384, 1.1, uma({ l: 20, r: 90 })) + glass(292, 262) + at(560, 378, 1.1, deer({ l: 30, r: 30 })) + sparks(560, 360),
    wetGarden + at(190, 384, 1.1, uma({ l: 20, r: 90 })) + glass(272, 262) + at(560, 380, 1.15, bull({ l: 30, r: 30 })) + sparks(560, 358),
    wetGarden + at(690, 340, 1.1, tree()) + prints([[60, 384], [130, 366], [200, 384], [270, 366]]) + at(360, 384, 1.15, uma({ l: 20, r: 20, m: 'scared' })) + muddyFeet(360, 384, 1.15) + at(560, 378, 1.7, `<g transform="scale(-1 1)">${mynah()}</g>`),
    room + wetWindow + prints([[560, 384], [470, 366], [390, 384]], -1) + at(240, 384, 1.1, uma({ l: 20, r: 60 })) + muddyFeet(240, 384, 1.1) + at(660, 384, 1.1, nani({ l: 80, r: 25 })) + at(560, 235, 0.55, bananas) + sparks(430, 372),
  ],
  'day-18': [
    nightRoom + nightWindow(70, 50) + clockAtNine + bedBack + `<g id="sleeper"><g transform="translate(378 318) rotate(-84)">${uma({ l: 10, r: 10, m: 'shut' })}</g></g>` + blanket('M285 290Q380 262 492 292V362H282Q270 326 285 290z'),
    nightRoom + nightWindow(590, 60) + bedBack + at(300, 372, 1.05, uma({ l: 40, r: 40, m: 'scared' })) + blanket('M262 312Q380 290 492 306V372H258z'),
    nightHills + moon(640, 85) + at(730, 335, 1.1, tree('#2f6b4a', '#24523c')) + at(330, 384, 1.1, uma({ l: 20, r: 60, m: '' })) + at(170, 384, 1.15, peacock()),
    square + moon(400, 70, 0.9) + bigDrum(540, 330, 1.25) + beats(540, 330) + at(270, 384, 1.05, uma({ l: 60, r: 60, m: 'scared' })) + at(130, 384, 1.05, peacock()),
    square + moon(400, 70, 0.9) + at(540, 268, 1.35, `<g transform="scale(-1 1)">${crow()}</g>`) + sticks(510, 190) + bigDrum(540, 330, 1.25) + at(270, 384, 1.05, uma({ l: 20, r: 60, m: '' })) + at(130, 384, 1.05, peacock()),
    daySquare + `<g id="morning">${sun(400, 85)}</g>` + at(560, 268, 1.3, `<g transform="scale(-1 1)">${crow()}</g>`) + bigDrum(560, 330, 1.25) + at(330, 384, 1.05, uma({ l: 20, r: 130 })) + at(190, 384, 1.05, amrita({ l: 120, r: 120 })) + at(710, 388, 1, peacock()),
  ],
  'day-20': [
    village + sun(700, 70) + well(590, 372, 1.05) + egg(400, 366, 0.95) + tuft(372, 392, 'left') + tuft(430, 392, 'right') + at(180, 384, 1.1, uma({ l: 20, r: 60 })),
    village + sun(90, 70) + well(640, 360, 0.95) + at(220, 384, 1.1, uma({ l: 20, r: 95 })) + egg(302, 262, 0.95) + at(460, 384, 1.1, monkey({ l: 60, r: 60 })),
    village + sun(90, 70) + well(560, 372, 1.05) + at(520, 288, 1.35, `<g transform="scale(-1 1)">${crow()}</g>`) + at(230, 384, 1.1, uma({ l: 20, r: 95 })) + egg(312, 262, 0.95) + say(400, 75, at(0, 4, 0.75, `<g id="blue-egg">${eggShape('#8fd3ea', '#6bb6d4')}</g>`)),
    villageEve + `<g id="low-sun">${el(650, 130, 46, 46, '#ff9a4d')}</g>` + well(660, 360, 0.95) + at(210, 384, 1.1, uma({ l: 20, r: 75 })) + egg(390, 312, 1) + cap(390, 345, 1) + at(510, 384, 1, monkey({ l: 70, r: 20 })),
    village + sun(90, 70) + at(640, 384, 1.05, monkey({ l: 20, r: 20, m: 'shut' })) + hatching(400, 250, 2.9) + cap(400, 334, 1.65) + at(170, 384, 1.05, uma({ l: 20, r: 60, m: '' })),
    village + sun(90, 70) + at(150, 384, 1.05, uma({ l: 130, r: 130 })) + at(680, 384, 1, monkey({ l: 120, r: 120 })) + shells(330, 358) + at(470, 384, 2, `<g transform="scale(-1 1)">${parrot()}</g>`) + at(350, 384, 0.95, `<g id="chick">${parrot()}</g>`),
  ],
  'day-21': [
    forest(shade) + at(250, 384, 1.05, uma({ l: 20, r: 60 })) + at(390, 384, 1.05, amrita({ l: 60, r: 20 })) + `<g id="breeze">${[[120, 120, 20], [300, 90, -30], [520, 130, 40], [640, 200, 10]].map(([x, y, r]) => `<g><g transform="translate(${x} ${y}) rotate(${r})">${pa('M-13 0Q0 -11 13 0Q0 11 -13 0z', '#3d9440')}</g></g>`).join('')}</g>`,
    forest() + longTail(410, 382, 1.1) + tallGrass(650, 398, 1.1) + at(110, 384, 1.05, amrita({ l: 60, r: 60, m: 'scared' })) + at(240, 384, 1.05, uma({ l: 20, r: 95, m: 'scared' })),
    forest() + longTail(520, 382, 0.9) + tallGrass(700, 398, 1) + at(400, 384, 1.1, monkey({ l: 60, r: 60 })) + at(90, 384, 1, amrita({ l: 20, r: 60, m: '' })) + at(215, 384, 1, uma({ l: 20, r: 60, m: '' })),
    forest() + longTail(370, 302, 1.1) + tallGrass(650, 398, 1.25) + at(300, 384, 1.1, monkey({ l: 75, r: 88 })) + at(70, 384, 0.95, amrita({ l: 60, r: 60, m: 'scared' })) + at(180, 384, 0.95, uma({ l: 60, r: 60, m: 'scared' })),
    forest() + longTail(370, 302, 1.1) + at(620, 384, 1.2, tiger({ l: 100, r: 30, m: '' })) + tallGrass(690, 398, 0.85) + at(300, 384, 1.1, monkey({ l: 75, r: 88, m: 'scared' })) + at(70, 384, 0.95, amrita({ l: 60, r: 60, m: 'scared' })) + at(180, 384, 0.95, uma({ l: 60, r: 60, m: 'scared' })),
    place(eve) + `<g id="low-sun">${el(640, 150, 46, 46, '#ff9a4d')}</g>` + at(90, 335, 1.15, tree()) + at(700, 330, 1.2, tree()) + at(130, 384, 0.95, amrita({ l: 20, r: 60 })) + at(260, 384, 0.95, uma({ l: 20, r: 60 })) + at(560, 384, 1, monkey({ l: 60, r: 60 })) + at(410, 384, 1.12, tiger({ l: 60, r: 60 })) + at(90, 390, 1.1, bush('#4f9245')) + at(690, 392, 1.3, bush('#4f9245')),
  ],
  'day-23': [
    kitchen + window23 + table + plate23(440, 282) + pile(440, 268) + at(200, 384, 1.05, uma({ l: 20, r: 80 })) + at(690, 384, 1.1, nani({ l: 80, r: 25 })),
    kitchen + window23 + table + plate23(440, 282) + pile(440, 268) + at(180, 384, 1.05, uma({ l: 20, r: 60, m: '' })) + housefly(440, 148, 1.3),
    kitchen + window23 + openDoor + table + plate23(440, 282) + pile(440, 268) + at(180, 384, 0.95, cat({ l: 120, r: 120, k: 1 }, '#e08a35')) + at(690, 384, 1.1, donkey({ l: 30, r: 30, m: '' })) + housefly(690, 226, 1.3),
    kitchen + window23 + openDoor + table + plate23(440, 282) + pile(440, 268) + at(210, 384, 0.95, cat({ l: 120, r: 120, k: 1 }, '#e08a35')) + at(640, 384, 1.1, donkey({ l: 130, r: 130, k: 1, m: 'scared' })) + housefly(560, 90, 1.2),
    underTree + at(200, 384, 1.05, deer({ l: 60, r: 60 })) + bigLeaf(440, 372, 1) + pile(440, 352) + at(650, 384, 1.5, `<g transform="scale(-1 1)">${crow()}</g>`),
    underTree + at(110, 384, 0.95, deer({ l: 60, r: 60 })) + at(215, 384, 0.95, uma({ l: 60, r: 60 })) + at(560, 384, 1, nani({ l: 60, r: 30 })) + at(670, 384, 0.95, donkey({ l: 60, r: 60 })) + at(755, 384, 0.8, cat({ l: 60, r: 60 }, '#e08a35')) + bigLeaf(385, 376, 0.85) + pile(385, 358, 0.9) + at(300, 388, 1, crow()) + housefly(470, 190, 1.3) + laddu(470, 222, 0.55),
  ],
  'day-06': [
    garden + at(80, 345, 1.25, tree()) + counting(215, 384, 1.1) + at(470, 384, 1.1, elephant({ l: 60, r: 60 })) + at(670, 384, 1, deer({ l: 60, r: 60 })) + meadow,
    garden + at(90, 340, 1, tree()) + at(520, 384, 1, deer({ l: 30, r: 30 })) + tallGrass(520, 396, 1.15) + at(240, 388, 1.9, flower('#ff5a8a')) + at(240, 268, 1.25, butterfly()) + meadow,
    garden + at(720, 335, 0.95, tree()) + at(350, 384, 1.15, `<g id="walker" style="opacity:0">${elephant()}</g>`) + bentElephant(395, 388, 1.3) + at(545, 394, 1.5, bush('#4f9245')) + meadow,
    garden + at(720, 335, 0.95, tree()) + bentElephant(445, 388, 1.3) + found(450, 384, 1.15) + at(595, 394, 1.5, bush('#4f9245')) + at(180, 384, 1.1, uma({ l: 20, r: 95 })) + meadow,
    garden + at(70, 340, 1, tree()) + at(545, 384, 1, deer({ l: 30, r: 30, m: '' })) + tallGrass(545, 396, 1.5) + at(545, 250, 1, `<g id="nose">${el(0, 0, 27, 20, '#fbe8cc')}${el(0, -8, 11, 8, '#2b1a12')}</g>`) + at(545, 205, 1, butterfly()) + at(210, 384, 1.1, uma({ l: 60, r: 60, m: '' })) + meadow,
    garden + at(60, 335, 0.95, tree()) + at(300, 384, 1, deer({ l: 110, r: 110 })) + at(690, 384, 1.05, elephant({ l: 60, r: 60 })) + at(500, 384, 1.1, nani({ l: 88, r: 25 })) + at(400, 255, 1, sweet) + at(115, 384, 1.05, uma({ l: 20, r: 130 })) + tallGrass(300, 396, 0.9),
  ],
};
