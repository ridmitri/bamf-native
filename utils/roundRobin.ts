export const roundRobin = (index: number, length: number) => {
  if (length) {
    return (index + length) % length;
  }
  return 0;
};

export default roundRobin;
