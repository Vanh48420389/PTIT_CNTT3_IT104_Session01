const a = 5;
const arr = [1, 2, 3, 4, 5];

a = 10; // Dong nay se gay loi vi const khong cho phep gan lai bien hang so 
arr[0] = 10; // Dong nay hop le vi bien mang co the thay doi gia tri phan tu cua doi tuong

console.log(a); // Output: 5
console.log(arr); // Output: [10, 2, 3, 4, 5]