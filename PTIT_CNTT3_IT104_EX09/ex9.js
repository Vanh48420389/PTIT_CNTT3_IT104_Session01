const sortArrays = (arr1, arr2) =>{
    return[...arr1, ...arr2].sort((a, b) => a - b);

}

const a = [1, 2, 3, 5, 9];
const b = [ 4, 6, 8, 10];
const result = sortArrays(a, b);
console.log(result);