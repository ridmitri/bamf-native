export const roundRobin = (index: number, length: number) => {
  return (index + length) % length;
};
