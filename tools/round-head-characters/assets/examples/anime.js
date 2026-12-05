// Nhân vật võ sĩ kiểu anime (nhân vật gốc) — một cấu hình gốc + một "trạng thái" ghi đè vài trường.
const base = {
  name: 'KAI', desc: 'Võ sĩ · trạng thái thường', mood: 'tu_tin',
  head: {rx: 43, ry: 43, jaw: .95, fill: '#F4D2B0'},
  face: {ex: 14, ey: 14, erx: 3.6, ery: 4.8, my: 30, by: 3, bl: 11, bw: 2.6, blush: .3, iris: '#3A3A46'},
  hair: {preset: 'spiky', c1: '#4A4A58', c2: '#121218', c3: '#6A6A7C', hl: '#8E8EA6'},
  accessories: [{kind: 'nose'}],
  outfit: {preset: 'gi', shirt: ['#E8572A', '#B23A16'], under: '#23305E', belt: '#23305E', emblem: '#B23A16'},
  pose: 'fight', arms: {sleeve: '#F2C9A0', w: 9, hand: 'fist', band: '#23305E'},
  legs: {baggy: true, pants: '#E8572A'},
  shoes: {style: 'boot', c: ['#2E4A9A', '#1A2B5E'], sole: '#14141A', trim: '#E8C547'}
};
const blue = {
  ...base, name: 'KAI · BÙNG NỔ', desc: 'Trạng thái xanh · tóc lam, mắt lam, hào quang', mood: 'quyet_tam', pose: 'power',
  hair: {preset: 'spiky', c1: '#A6F1FF', c2: '#1C7FE6', c3: '#0F5BB8', hl: '#FFFFFF'},
  face: {...base.face, iris: '#1FB4F0', bc: '#1466C8'},
  aura: {c1: '#C4F7FF', c2: '#2E8BFF'}
};
export const ANIME = [base, blue];
