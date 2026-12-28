export const paint = {
  Red: '#DB2C27',
  Blue: '#1C62D6',
  Green: '#118549',
  Purple: '#7A3FC4',
  Orange: '#C44F0A',
  Teal: '#0B7A85',
};
export const yellow = '#FFC61A';
export const steel = '#C6CAD1';

/** The app's kilogram set, heaviest first. Heights are out of 128. */
const plates = [
  { weight: 25, color: paint.Red, height: 128 },
  { weight: 20, color: paint.Blue, height: 128 },
  { weight: 15, color: yellow, height: 110 },
  { weight: 10, color: paint.Green, height: 94 },
  { weight: 5, color: '#F4F3EE', height: 74 },
  { weight: 2.5, color: paint.Red, height: 58 },
  { weight: 1.25, color: steel, height: 46 },
];

export const bar = 20;

/** The plates for one side of the bar, from the collar out. */
export function eachSide(total: number) {
  const side = [];
  let left = (total - bar) / 2;
  for (const plate of plates) {
    for (; left >= plate.weight; left -= plate.weight) side.push(plate);
  }
  return side;
}
