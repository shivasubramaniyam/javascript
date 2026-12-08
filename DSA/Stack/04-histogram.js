/**
 * Finds the area of the largest rectangle in a histogram.
 *
 * Intuition & Approach (Monotonic Increasing Stack):
 * 1. Every bar `h` can extend left and right until it hits a bar strictly shorter than itself.
 * 2. We maintain a stack of bar indices in strictly increasing order of their heights.
 * 3. When we encounter a bar shorter than or equal to the stack's top bar, the current index `i`
 *    acts as the "right smaller boundary" for the top bar.
 * 4. We pop the top bar as our rectangle's height `h`. The new top of the stack (or `-1` if empty)
 *    is its "left smaller boundary". The width is `i - left - 1`.
 * 5. A virtual sentinel bar of height `0` at `i === n` flushes any remaining bars from the stack.
 *
 * @complexity
 * Time: O(n) — Each bar index is pushed onto and popped from the stack at most once.
 * Space: O(n) — The stack stores at most `n` indices in the worst case (strictly increasing heights).
 *
 * @param {number[]} heights - Array of non-negative integers representing bar heights (width = 1).
 * @return {number} Maximum rectangular area possible in the histogram.
 */

function GreaterheightInhistogram(heights) {
  const n = heights.length;
  const stack = [];
  let maxArea = 0;

  for (let i = 0; i <= n; i++) {
    const currHeight = i === n ? 0 : heights[i];

    while (stack.length > 0 && heights[stack[stack.length - 1]] >= currHeight) {
      const h = heights[stack.pop()];
      const left = stack.length === 0 ? -1 : stack[stack.length - 1];
      const width = i - left - 1;
      maxArea = Math.max(maxArea, h * width);
    }
    stack.push(i);
  }
  return maxArea;
}

console.log(GreaterheightInhistogram([2, 1, 5, 6, 2, 3]));
