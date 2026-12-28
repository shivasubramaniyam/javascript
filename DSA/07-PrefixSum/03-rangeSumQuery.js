/**
 * LeetCode 303. Range Sum Query - Immutable
 *
 * Example Input:
 *   nums = [-2, 0, 3, -5, 2, -1]
 *   sumRange(0, 2) // Output: 1  ((-2) + 0 + 3)
 *   sumRange(2, 5) // Output: -1 (3 + (-5) + 2 + (-1))
 *   sumRange(0, 5) // Output: -3 ((-2) + 0 + 3 + (-5) + 2 + (-1))
 *
 * Approach (Prefix Sum Array):
 * 1. Initialize a `prefix` array of size `nums.length + 1` filled with `0`s.
 *    (Index `0` acts as a base case so we don't need extra boundary checks when `left === 0`.)
 * 2. Populate `prefix` such that `prefix[i + 1]` stores the sum of all elements
 *    from index `0` to `i` (`prefix[i] + nums[i]`).
 * 3. To answer `sumRange(left, right)`, subtract the prefix sum before `left`
 *    from the prefix sum up to `right`: `prefix[right + 1] - prefix[left]`.
 *
 * Time Complexity:  O(n) for constructor | O(1) per `sumRange` query.
 * Space Complexity: O(n) — for storing the `prefix` array.
 */

/**
 * @param {number[]} nums
 */
var NumArray = function (nums) {
  this.prefix = new Array(nums.length + 1).fill(0);

  for (let i = 0; i < nums.length; i++) {
    this.prefix[i + 1] = this.prefix[i] + nums[i];
  }
};

/**
 * @param {number} left
 * @param {number} right
 * @return {number}
 */
NumArray.prototype.sumRange = function (left, right) {
  return this.prefix[right + 1] - this.prefix[left];
};

// Example usage:
const obj = new NumArray([-2, 0, 3, -5, 2, -1]);
console.log(obj.sumRange(0, 2)); // Output: 1
console.log(obj.sumRange(2, 5)); // Output: -1
console.log(obj.sumRange(0, 5)); // Output: -3
