function containsDuplicate(nums: number[]): boolean {
  const lookup = new Set();

  for (let i = 0; i < nums.length; i++) {
    if (lookup.has(nums[i])) return true;
    lookup.add(nums[i]);
  }

  return false;
}

export default containsDuplicate;
