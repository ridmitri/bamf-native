export const roundRobin = (index: number, length: number) =>
  (index + length) % length;

export default roundRobin;
