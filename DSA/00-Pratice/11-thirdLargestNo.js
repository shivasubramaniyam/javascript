/** Initialize trackers: Set first, second, and third to -Infinity (this handles arrays with negative numbers cleanly).

Skip duplicates: For each num in nums, if it already equals first, second, or third, skip it so duplicates don't shift your rankings.

Shift values down:

If num > first: shift first -> second -> third, then update first = num.

Else if num > second: shift second -> third, then update second = num.

Else if num > third: update third = num.

Return the result: If third is still -Infinity (fewer than 3 distinct numbers existed), return first; otherwise, return third. */

function ThirdMaximumNumber(num) {
  const n = num.length;
  let m1 = -Infinity,
    m2 = -Infinity,
    m3 = -Infinity;

  for (const nums of num) {
    if (nums === m1 || nums === m2 || nums === m3) continue;

    if (nums > m1) {
      m3 = m2;
      m2 = m1;
      m1 = nums;
    } else if (nums > m2) {
      m3 = m2;
      m2 = nums;
    } else if (nums > m3) {
      m3 = nums;
    }
  }
  return m3 === -Infinity ? m1 : m3;
}

console.log(ThirdMaximumNumber([3, 2, 1])); // Output: 1
console.log(ThirdMaximumNumber([1, 2])); // Output: 2 (fewer than 3 distinct values)
console.log(ThirdMaximumNumber([2, 2, 3, 1]));
