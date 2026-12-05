// Động vật: ngồi bốn chân, không mặc quần áo, chân là bàn chân thú (xem references/design-recipes.md)
export const ANIMALS = [
  { name: 'MƯỚP', desc: 'Mèo mướp · lười · hay ngủ', mood: 'binh_thuong',
    head: {rx: 46, ry: 41, jaw: 1.05, fill: '#E9A35C'},
    face: {ex: 16, ey: 4, erx: 3.8, ery: 5.6, my: 24, by: -9, bl: 7, bw: 1.2, blush: .6},
    animal: {ears: 'cat', tail: 'cat', fur: ['#F2B36E', '#C9782E'], marks: 'tabby', stripe: '#A85B22', whiskers: true, nose: '#E77F86', belly: '#FFF3E2', muzzle: '#FFF7EE'} },
  { name: 'CÚN', desc: 'Chó cỏ · nhiệt tình · ham ăn', mood: 'vui',
    head: {rx: 44, ry: 42, jaw: 1.1, fill: '#F1DDB8'},
    face: {ex: 15, ey: 4, erx: 3.6, ery: 5.4, my: 25, by: -9, bl: 8, bw: 1.4, blush: .5},
    animal: {ears: 'dog', tail: 'dog', fur: ['#F6E6C6', '#D8B98A'], ear: '#9A6338', marks: 'patch', patch: '#B98250', nose: '#2A2220', belly: '#FFFDF6', collar: '#D8403A', tag: '#F2C230'} },
  { name: 'BÔNG', desc: 'Thỏ trắng · nhút nhát', mood: 'nguong',
    head: {rx: 42, ry: 40, jaw: .95, fill: '#F7F3EE'},
    face: {ex: 14, ey: 6, erx: 3.6, ery: 5.6, my: 23, by: -6, bl: 7, bw: 1.1, blush: 1},
    animal: {ears: 'rabbit', tail: 'stub', fur: ['#FFFFFF', '#DCD5CC'], ear: '#F4B7B0', nose: '#F08A96', belly: '#FFFFFF', muzzle: '#FFFFFF'} }
];
