function checkEndString(str, ending) {
    if(str.endsWith(ending)){
        return true;
    }
    return false;
}


console.log(checkEndString("Hello World!", "Hello"));
console.log(checkEndString("Hi there!", "there!")); 