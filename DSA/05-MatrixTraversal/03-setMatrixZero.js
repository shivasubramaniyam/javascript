/** if we found the zero in the matrix
 * we are gonna change the entire row and column to zero in the matrix
 *
 * there are 3 approach
 * brute force
 * better approach
 * optimal approach
 */

/*
 * ============================================================================
 * 1. BRUTE FORCE APPROACH
 * ============================================================================
 * Intuition:
 * When we encounter a 0 in the original matrix, we want to turn its entire row
 * and column into 0s. However, if we modify the matrix in-place while scanning,
 * we won't know which 0s were original and which ones we just added.
 *
 * Approach:
 * - Create a true deep copy (`temp`) of the input matrix so our reads from
 *   `matrix` stay clean while we mutate `temp`.
 * - Traverse every cell `(i, j)` of the original `matrix`.
 * - Whenever `matrix[i][j] === 0`, loop through row `i` (0 to n-1) and column `j`
 *   (0 to m-1) in `temp` and set those cells to 0.
 *
 * Complexity:
 * - Time:  O((m * n) * (m + n)) -> Scanning the grid and zeroing out rows/cols.
 * - Space: O(m * n) -> Storing a separate copy of the entire matrix.
 */

function BruteForce(matrix) {
  const m = matrix.length;
  const n = matrix[0].length;
  const temp = matrix.map((row) => [...row]);
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      if (matrix[i][j] === 0) {
        for (let k = 0; k < n; k++) {
          temp[i][k] = 0; //marking ith row as 0
        }
        for (let k = 0; k < n; k++) {
          temp[k][j] = 0; //marking jth col as 0
        }
      }
    }
  }
  return temp;
}

/**
 * ============================================================================
 * 2. BETTER APPROACH (Using Extra Marker Arrays)
 * ============================================================================
 * Intuition:
 * Instead of zeroing out rows and columns immediately (which causes redundant
 * overwrites), we can just record *which* rows and columns need to be zeroed
 * in a first pass, and update the matrix in a second pass.
 *
 * Approach:
 * - Create two boolean tracking arrays: `row` of size `m` and `col` of size `n`.
 * - First Pass: Traverse the matrix. If `matrix[i][j] === 0`, mark `row[i] = true`
 *   and `col[j] = true`.
 * - Second Pass: Traverse the matrix again. If either `row[i]` or `col[j]` is
 *   true, set `matrix[i][j] = 0`.
 *
 * Complexity:
 * - Time:  O(2 * (m * n)) ≈ O(m * n) -> Two clean passes over the matrix.
 * - Space: O(m + n) -> Two 1D arrays to track zeroed rows and columns.
 */

function BetterApproach(matrix) {
  const m = matrix.length;
  const n = matrix[0].length;
  const row = Array(m).fill(false);
  const col = Array(n).fill(false);
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      if (matrix[i][j] === 0) {
        row[i] = true;
        col[j] = true;
      }
    }
  }
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      if (row[i] === true || col[j] === true) {
        matrix[i][j] = 0;
      }
    }
  }

  return matrix;
}

/**
 * ============================================================================
 * 3. OPTIMAL APPROACH (In-Place Markers using First Row & Column)
 * ============================================================================
 * Intuition:
 * Instead of allocating external `row` and `col` arrays (O(m + n) space), we
 * can reuse the matrix's own 0th row and 0th column as our marker arrays.
 * Because `matrix[0][0]` overlaps for both the first row and first column, we
 * use two boolean flags to remember whether the first row/column originally had 0s.
 *
 * Approach:
 * - Step 1: Scan the first row and first column to set `firstRowImpacted` and
 *   `firstColImpacted`.
 * - Step 2: Scan the inner submatrix `(1..m-1, 1..n-1)`. If `matrix[i][j] === 0`,
 *   mark its corresponding headers: `matrix[i][0] = 0` and `matrix[0][j] = 0`.
 * - Step 3: Re-scan the inner submatrix `(1..m-1, 1..n-1)`. If either header
 *   (`matrix[i][0]` or `matrix[0][j]`) is 0, set `matrix[i][j] = 0`.
 * - Step 4: Finally, zero out the 0th row and/or 0th column if their respective
 *   impacted flags were true.
 *
 * Complexity:
 * - Time:  O(m * n) -> Linear with respect to the total number of cells.
 * - Space: O(1) -> Constant extra space (only two boolean variables).
 */

function OptimalApproach(matrix) {
  const m = matrix.length;
  const n = matrix[0].length;
  let firstRowImpacted = false;
  let firstColImpacted = false;
  //check whether the 1st row is impacted or not in the code
  for (let col = 0; col < n; col++) {
    if (matrix[0][col] === 0) {
      firstRowImpacted = true;
      break;
    }
  }
  //check whether the 1st col is impacted or not in the codes
  for (let row = 0; row < m; row++) {
    if (matrix[row][0] === 0) {
      firstColImpacted = true;
      break;
    }
  }

  //set marker in the 1st row and col
  for (let i = 1; i < m; i++) {
    for (let j = 1; j < n; j++) {
      if (matrix[i][j] === 0) {
        matrix[i][0] = 0;
        matrix[0][j] = 0;
      }
    }
  }

  for (let i = 1; i < m; i++) {
    for (let j = 1; j < n; j++) {
      if (matrix[i][0] === 0 || matrix[0][j] === 0) {
        matrix[i][j] = 0;
      }
    }
  }

  if (firstRowImpacted) {
    for (let j = 0; j < n; j++) {
      matrix[0][j] = 0;
    }
  }

  if (firstColImpacted) {
    for (let i = 0; i < m; i++) {
      matrix[i][0] = 0;
    }
  }

  return matrix;
}

// ============================================================================
// DRIVER CODE & EXECUTION
// ============================================================================
const sampleInput = [
  [1, 1, 1, 1],
  [1, 0, 1, 1],
  [1, 1, 0, 1],
  [0, 1, 1, 1],
];

// Helper to clone the 2D matrix so each function gets a fresh unmodified input
const cloneMatrix = (mat) => mat.map((row) => [...row]);

console.log("Original Matrix:");
console.table(sampleInput);

console.log("1. Brute Force Output:");
console.table(BruteForce(cloneMatrix(sampleInput)));

console.log("2. Better Approach Output:");
console.table(BetterApproach(cloneMatrix(sampleInput)));

console.log("3. Optimal Approach Output:");
console.table(OptimalApproach(cloneMatrix(sampleInput)));
