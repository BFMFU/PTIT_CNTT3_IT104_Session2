function checkElement(array, target){
    for(let i in array){
        if(array[i] === target){
            return true;
        }
    }
    return false;
}

console.log(checkElement([1, 2, 3, 4], 3)); 
console.log(checkElement([1, 2, 3, 4], 5));