// Scene registry: each scene says where the anchor is, where the 2D character stands and which camera shots exist.
// The script compiler (src/shared/kich_ban.js) picks shots BY NAME, so a script never contains coordinates.
// Camera 'loco' mode = offsets from the anchor (the locomotive, or the fixed cabin); 'world' = absolute.
export const SCENES = {
  ga_tau: {
    mo_ta: 'Ga tau mua thu, dau may hoi nuoc dang chay cham vao ga; nhan vat o cua so cabin.',
    loco: { z0: -7.0, v0: 0.5, accel: 0.1 },
    character: { pos: [-0.65, 2.15, -3.5] },
    smoke: { mode: 'chuff' },
    noTrees: [[[-9.5, -16.5], [0, -9]], [[-7.0, -12.5], [0, -4]]],
    shots: {
      wide: { pos: { mode: 'world', a: [-13.5, 2.2, -22.0], b: [-9.5, 2.5, -15.0] }, target: { mode: 'loco', a: [-0.4, 2.9, 0.0], b: [-1.0, 3.3, -3.0] }, fov: [58, 40], dof: 12, shake: 0.012 },
      detail: { pos: { mode: 'world', a: [-7.6, 1.0, -4.4], b: [-7.0, 1.1, -2.4] }, target: { mode: 'loco', a: [-0.8, 1.35, 0.7], b: [-0.8, 1.4, 1.9] }, fov: [50, 48], dof: 30, shake: 0.02 },
      character: { pos: { mode: 'loco', a: [-7.4, 3.5, -2.0], b: [-6.4, 3.5, -2.7] }, target: { mode: 'loco', a: [-1.2, 3.45, -3.4], b: [-1.2, 3.45, -3.4] }, fov: [36, 32], dof: 26, shake: 0.008 },
      push: { pos: { mode: 'loco', a: [-5.9, 3.45, -3.0], b: [-4.3, 3.5, -3.35] }, target: { mode: 'loco', a: [-1.2, 3.55, -3.4], b: [-1.2, 3.6, -3.4] }, fov: [30, 25], dof: 34, shake: 0.006 },
    },
  },
  nha_go: {
    mo_ta: 'Nha go giua rung thu; nhan vat o cua so, den long treo canh cua; khoi bay tu ong khoi da.',
    loco: { z0: 0, v0: 0, accel: 0 },
    character: { pos: [-0.9, 0.55, -3.5] },
    smoke: { mode: 'steady', pos: [0.9, 4.75, -4.3] },
    noTrees: [[[-9.5, -12], [-1.6, -3.5]], [[-5.6, -2], [-1.6, -3.5]], [[-9, -4], [-1.6, -3.5]]],
    shots: {
      wide: { pos: { mode: 'loco', a: [-9.5, 2.6, -12.0], b: [-8.0, 2.2, -9.0] }, target: { mode: 'loco', a: [-1.0, 2.2, -3.5], b: [-1.2, 2.0, -3.5] }, fov: [52, 42], dof: 12, shake: 0.012 },
      detail: { pos: { mode: 'loco', a: [-4.6, 1.5, -0.9], b: [-4.0, 1.6, -1.6] }, target: { mode: 'loco', a: [-1.7, 1.9, -2.35], b: [-1.7, 1.9, -2.35] }, fov: [40, 36], dof: 28, shake: 0.01 },
      character: { pos: { mode: 'loco', a: [-5.6, 1.9, -2.0], b: [-4.8, 1.9, -2.6] }, target: { mode: 'loco', a: [-1.3, 1.9, -3.5], b: [-1.3, 1.9, -3.5] }, fov: [36, 32], dof: 26, shake: 0.008 },
      push: { pos: { mode: 'loco', a: [-4.6, 1.9, -3.0], b: [-3.3, 1.9, -3.3] }, target: { mode: 'loco', a: [-1.4, 2.0, -3.5], b: [-1.4, 2.0, -3.5] }, fov: [30, 25], dof: 34, shake: 0.006 },
    },
  },
};
