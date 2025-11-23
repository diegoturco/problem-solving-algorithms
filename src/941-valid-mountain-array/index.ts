function isValidMountainArray(arr: number[]): boolean {
  
    // sanity validation
    if (arr.length < 3) {
        return false
    }

    let i = 1;

    // increasing sequence
    while (i < arr.length && arr[i] > arr[i-1]) {
        console.log(`${arr[i]} > ${arr[i-1]}`);
        i++;
    }

    if (i === 1 || i === arr.length) {
        return false;
    }

    // decresing sequence
    while (i < arr.length && arr[i] < arr[i-1]) {
        console.log(`${arr[i]} < ${arr[i-1]}`);
        i++;
    }

    // return true when the iterable is at the last position
    return i === arr.length;
};

export default isValidMountainArray;
