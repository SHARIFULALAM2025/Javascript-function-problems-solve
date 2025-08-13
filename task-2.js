function sumOfArray(arr) {
    if (typeof arr === false) {
        return 'Invalid';
    }
    let sum = 0;
    for (const element of arr) {
        if (typeof element!='number') {
            return 'Invalid'
        }
        sum = sum + element;
        
    };
    return sum;
};
const data = [3,5,"eksho",8];
const result = sumOfArray(data);
console.log(result);
