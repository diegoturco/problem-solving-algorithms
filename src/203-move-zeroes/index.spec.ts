import moveZeroes from ".";

describe("move zeroes", () => {
  it("case 1", () => {
    const nums = [0, 1, 0, 3, 12];
    expect(moveZeroes(nums)).toEqual([1, 3, 12, 0, 0]);
  });

  it("case 2", () => {
    const nums = [0];
    expect(moveZeroes(nums)).toEqual([0]);
  });
});
