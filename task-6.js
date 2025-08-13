function willSuccess(arr) {
    if (!Array.isArray(arr)) {
        return '"Invalid"';
    }
    let val = [];
    let val1 = [];
    for (const element of arr) {
        
        if (element >= 50) {
            val.push(element);

        } else if (element < 50) {
            val1.push(element);
        };
        
        
    }
    if (val.length > val1.length) {
        return true;
    }
    return false;
}
const data = 90;
const result = willSuccess(data);
console.log(result);
