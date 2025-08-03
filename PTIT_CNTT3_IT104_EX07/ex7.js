const sumArrays = (...arrays) =>
  arrays.map(arr =>
    Array.isArray(arr) ? arr.reduce((sum, num) => sum + num, 0) : 0
  );

console.log(sumArrays([1, 2], [6, 7, 8], [12, 8]));
// Output: [3, 21, 20]

