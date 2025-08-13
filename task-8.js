function calculateSleepTime(arr) {
    if (Array.isArray(arr)=== false) {
        return '"invalid"'
    }
    let count = 0;
    for (const element of arr) {
        if (typeof element !=='number') {
            return '"invalid"'
        }
       count+=element
        
    };
    let totalHour = Math.floor(count / 3600);
    let totalMinute = Math.floor((count - totalHour * 3600) / 60);
    let totalSecond = (count - totalMinute * 60) % 3600;
    let result = {
        hours: totalHour,
        minute: totalMinute,
        second:totalSecond,
    }
    return result;
    
};
const times = [1000,499,519,300];
const result = calculateSleepTime(times);
console.log(result);
