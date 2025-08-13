function casOut(params) {
    
    if ((typeof params !='number')|| params < 0 ) {
        return 'Invalid';
    };
    let taka=(params * 1.75)/100;
   
    return taka;


};
const data = 'meawuu';
const result = casOut(data);
console.log(result);
