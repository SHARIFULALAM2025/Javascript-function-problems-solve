function Merid(Obj1,Obj2) {
    if ((typeof Obj1 !== 'object')||(typeof Obj2 !=='object')) {
        return 'Invalid';
    };
    if ((Obj1.gender !== Obj2.gender)&&(Math.abs(Obj1.age - Obj2.age )<=7)) {
        return true;
    }
    return false;


};
const data = {
    Name: 'shariful alam',
    gender: 'male',
    age: 24,
};

const data1 = 
{
    Name: "Sanmina",
    gender: 'female',
    age: 32,
};
const result = Merid(data, data1);
console.log(result);
