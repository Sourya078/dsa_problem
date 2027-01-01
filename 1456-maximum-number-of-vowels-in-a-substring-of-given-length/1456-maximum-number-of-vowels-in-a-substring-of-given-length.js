/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var maxVowels = function(s, k) {
    let vowelCount=0;
    let maxVowelCount=-Infinity;
    for(let i=0;i<k;i++){
        if("aeiou".includes(s[i])){
            vowelCount++;
        }
    }
    maxVowelCount=vowelCount;
    for(let j=k;j<s.length;j++){
        if("aeiou".includes(s[j-k])){
            vowelCount--;
        }
        if("aeiou".includes(s[j])){
            vowelCount++;
        }
        maxVowelCount=Math.max(maxVowelCount,vowelCount);
    }
    return maxVowelCount;
};