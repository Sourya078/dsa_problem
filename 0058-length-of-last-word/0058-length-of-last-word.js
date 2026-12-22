/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLastWord = function(s) {
    let pointer=s.length-1;
    let count=0;
    while(pointer>=0 && s[pointer]===" "){
        pointer--;
    }
    while(pointer>=0 && s[pointer]!==" "){
        pointer--;
        count++;
    }
    return count;
};