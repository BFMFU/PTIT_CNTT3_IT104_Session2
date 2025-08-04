function sum(array) {
    let sum = 0;
    for(let i of array) {
        if (array[i]%2 === 0) {
            sum += array[i];
        }
    }
    return sum;
}

let arr = [1, 2, 3, 4, 5, 6];

console.log("Tổng các số chẵn trong mảng là: " + sum(arr));