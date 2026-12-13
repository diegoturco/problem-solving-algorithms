function moveZeroes(nums: number[]): number[] {
  console.log("original array:" + nums);
  let j = 0;
  for (let i = 0; i < nums.length; i++) {
    console.log(`i: ${i} ` + `value: ${nums[i]}`);
    console.log(`j: ${j} ` + `value: ${nums[j]}`);

    if (nums[i] != 0) {
      const temp = nums[i];
      console.log("temp:" + temp);

      nums[i] = nums[j];
      console.log(`i: ${i} ` + `value: ${nums[i]}`);

      nums[j] = temp;
      console.log(`j: ${j} ` + `value: ${nums[j]}`);

      j++;
    }

    console.log("changed array:" + nums);
  }

  return nums;
}

export default moveZeroes;
