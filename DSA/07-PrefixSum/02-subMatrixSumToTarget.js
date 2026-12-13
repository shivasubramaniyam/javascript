/**Number of Submatrices That Sum to Target (LeetCode 1074):
 * Given an $m \times n$ integer matrix and an integer target,
 * return the number of non-empty submatrices that sum to target.
 *
 * Intuition
 *
 * This problem is the 2D extension of Subarray Sum Equals K (LeetCode 560)
 * which you just practiced.In a 1D array, you find subarrays summing
 * to target in $O(n)$ time using prefix sums and a hash map.
 * In a 2D matrix, if you fix the top and bottom row boundaries
 * ($r_1$ and $r_2$) and squash all elements in each column between
 * $r_1$ and $r_2$ into a single column sum, the 2D problem collapses
 *  into the exact same 1D subarray sum problem across the columns.
 * ApproachCompute
 *  Row-wise Prefix Sums: Precompute prefix sums for each row in-place
 *  (or in a copy) so that matrix[r][c] stores the sum of elements from
 *  column 0 to c in row r. This lets you get the sum of any row segment [c1..c2]
 * in $O(1)$ time.Fix Column Boundaries (c1 and c2): Use two nested
 *  loops to pick every pair of left and right columns
 * (0 <= c1 <= c2 < cols). (Note: Fixing columns instead of rows works identically and gives $O(\text{cols}^2 \cdot \text{rows})$ time—if cols > rows, fixing rows instead gives $O(\text{rows}^2 \cdot \text{cols})$).Run 1D Subarray Sum Equals Target Down the Rows: For each fixed (c1, c2) pair, initialize a hash map map = new Map([[0, 1]]) and currSum = 0. Iterate r from 0 to rows - 1:Calculate the row's sum between c1 and c2: rowSum = matrix[r][c2] - (c1 > 0 ? matrix[r][c1 - 1] : 0).Add rowSum to currSum.Check if currSum - target exists in map; if so, add its frequency to count.Record currSum in map. */

function numSubmatrixSumTarget(matrix, target) {
  const rows = matrix.length;
  const cols = matrix[0].length;

  // step 1 : compute prefix sum for each row
  for (let r = 0; r < rows; r++) {
    for (let c = 1; c < cols; c++) {
      matrix[r][c] += matrix[r][c - 1];
    }
  }
  console.log(matrix);

  let count = 0;
  // Step 2: Fix left (c1) and right (c2) column boundaries
  for (let c1 = 0; c1 < cols; c1++) {
    for (let c2 = c1; c2 < cols; c2++) {
      // Step 3: 1D "Subarray Sum Equals Target" across the rows
      const map = new Map();
      map.set(0, 1);
      let currSum = 0;

      for (let r = 0; r < rows; r++) {
        // Sum of row `r` from column `c1` to `c2`}
        const rowSum = matrix[r][c2] - (c1 > 0 ? matrix[r][c1 - 1] : 0);
        currSum += rowSum;

        if (map.has(currSum - target)) {
          count += map.get(currSum - target);
        }

        map.set(currSum, (map.get(currSum) || 0) + 1);
      }
    }
  }
  return count;
}

const matrix = [
  [0, 1, 0],
  [1, 1, 1],
  [0, 1, 0],
];
console.log(numSubmatrixSumTarget(matrix, 0)); // Output: 4
