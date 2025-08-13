function countVowel(Str) {
    if (typeof Str != 'string') {
        return 'Invalid';
    }
    const newStr = Str.replace(/[^a-zA-Z]/g, '').toLowerCase();
    
    let count = 0;
    let constant = '';
  for (let index = 0; index < newStr.length; index++) {
      const element = newStr[index];
    //   console.log(element);
      //consonant
      if ((element != 'a') && (element != 'e') && (element != 'i') && (element != 'o') && (element != 'u')) {
          constant += element;
          count = count + 1;
      }
      //vowel count
    //   if ((element== 'a') || (element== 'e') || (element== 'i') || (element== 'o') || (element== 'u')) {
    //       constant += element;
    //       count = count + 1;
    //   }
      
      
    }
    return `${count}, ${constant}`;
};
const data = '12345b';
const result = countVowel(data);
console.log(result);
