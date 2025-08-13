function validContact(numbers) {
    if (typeof numbers !='string') {
        return 'Invalid';
    }
    if (( numbers.length != 11) && (numbers != numbers.includes('01') )) {
        return false;
    } else {
        return true;
    } 
};

const num = true;
const result = validContact(num);
console.log(result);
