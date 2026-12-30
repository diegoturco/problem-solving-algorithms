function numRescueBoats(people: number[], limit: number): number {
  // time complexity: O(n.log(n))
  // space complexity: O(1)

  people.sort((a, b) => a - b); // O(n.log(n))
  console.log(`people's weight sorted: ${people}`);

  let light = 0;
  let heavy = people.length - 1;
  let boats = 0;

  // loop through data and shrink when necessary O(n)
  while (light <= heavy) {
    console.log(`light: ${people[light]} heavy: ${people[heavy]}`);

    if (light == heavy) {
      boats += 1;
      break;
    }

    if (people[light] + people[heavy] <= limit) {
      // it supports two people on the boat
      boats += 1;
      light += 1;
      heavy -= 1;
    } else {
      // it doesn't support two people on the boat
      boats += 1;
      heavy -= 1;
    }
  }

  return boats;
}

export default numRescueBoats;
