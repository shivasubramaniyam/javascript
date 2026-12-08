/**
 * Find All Numbers Disappeared in an Array (1 to n)
 *
 * Approach (In-Place Index Marking):
 * - Pass 1 (Mark seen numbers):
 *   - For each element, take its absolute value (in case it was already negated)
 *     and map it to its target index: `idx = Math.abs(nums[i]) - 1`.
 *   - If `nums[idx] > 0`, negate it to mark that this number exists in the array.
 *
 * - Pass 2 (Collect missing numbers):
 *   - Iterate through the array again.
 *   - Any index `i` where `nums[i] > 0` means `i + 1` was never seen and is missing.
 *
 * Complexity: Time O(n) | Space O(1) extra space (mutates input array)
 */

function findDisappearedNumbers(nums) {
  const n = nums.length;
  const missing = [];
  for (let i = 0; i < n; i++) {
    const idx = Math.abs(nums[i]) - 1;
    if (nums[idx] > 0) {
      nums[idx] = -nums[idx];
    }
  }
  // console.log(nums);

  for (let i = 0; i < n; i++) {
    if (nums[i] > 0) {
      missing.push(i + 1);
    }
  }
  return missing;
}
console.log(findDisappearedNumbers([4, 3, 2, 7, 8, 2, 3, 1]));
