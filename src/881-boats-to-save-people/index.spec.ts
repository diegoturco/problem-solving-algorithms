import numRescueBoats from ".";

describe("boats to save people", () => {
  it("case 1", () => {
    const people = [1, 2];
    expect(numRescueBoats(people, 3)).toEqual(1);
  });

  it("case 2", () => {
    const people = [3, 2, 2, 1];
    expect(numRescueBoats(people, 3)).toEqual(3);
  });

  it("case 3", () => {
    const people = [3, 5, 3, 4];
    expect(numRescueBoats(people, 5)).toEqual(4);
  });

  it("case 4", () => {
    const people = [44, 10, 29, 12, 49, 41, 23, 5, 17, 26];
    expect(numRescueBoats(people, 50)).toEqual(6);
  });
});
