import isValidMountainArray from ".";

describe("valid mountain array", () => {
  it("case 1", () => {    
    expect(isValidMountainArray([2, 1])).toBe(false);
  });

  it("case 2", () => {
    expect(isValidMountainArray([3, 5, 5])).toBe(false);
  });

  it("case 3", () => {
    expect(isValidMountainArray([0, 3, 2, 1])).toBe(true);
  });
});
