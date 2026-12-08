/** longest common prefix of the given array of strings
 *
 * given the ["flower","flow","flight should return "fl"]
 *
 *
 */

function LCP(strs) {
  const n = strs.length;
  let a = strs;
  const res = [];
  let f = a[0];

  for (let i = 0; i < f.length; i++) {
    for (let j = 0; j < n; j++) {
      if (strs[j][i] !== f[i]) {
        return res;
      }
    }
    res.push(f[i]);
  }
}

console.log(LCP(["flower", "flow", "flight"]));
