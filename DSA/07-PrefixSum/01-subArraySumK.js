/**sub array sum equals k
 * given the array nums = [1,1,1] k=2 we have the {1,1} {1,1} => output = 2
 * given the array nums = [1,-1,0] k=0 we have the {1,-1}{1,-1,0}{0} => output = 3
 *
 * in brute force approach
 * 1) find all possible subarray
 * 2) find the sum and check the target
 *
 * in optimal method we are trying to get the cummulative sum
 * in an array [1,4,1,2,6] we are going to get the cummulation sum at idx 0 is 1
 * 5 in idx 1
 * 6 in idx 2 and so on
 * put it in the map
 * we are going to check the sum-target = value
 * if the value is present in the map we are going to increment the answer
 */

function BruteForce(nums, target) {
  const n = nums.length;
  let answer = 0;

  for (let i = 0; i < n; i++) {
    let sum = 0;
    for (let j = i; j < n; j++) {
      sum += nums[j];
      if (sum === target) answer++;
    }
  }
  return answer;
}

console.log(BruteForce([1, 1, 1], 2));

function OptimalSolution(nums, target) {
  const n = nums.length;
  const map = new Map();
  map.set(0, 1); // Base case: prefix sum of 0 seen once before starting
  let answer = 0;
  let cummSum = 0;

  for (let i = 0; i < n; i++) {
    cummSum += nums[i];
    const dif = cummSum - target;
    if (map.has(dif)) {
      answer += map.get(dif);
    }

    map.set(cummSum, (map.get(cummSum) || 0) + 1);
  }
  return answer;
}

console.log(OptimalSolution([1, 1, 1], 2));
