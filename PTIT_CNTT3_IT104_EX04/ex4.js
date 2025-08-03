
function checkParity(a) {
    if(typeof a !== "number" || isNaN(a)) {
        console.log("Khong phai la so");
        return;
    }
    if (a % 2 === 0) {
        console.log("So chan");
    } else {
        console.log("So le");
    }

}



checkParity(4); // Output: So chan
checkParity(5); // Output: So le
checkParity("abc"); // Output: Khong phai la so