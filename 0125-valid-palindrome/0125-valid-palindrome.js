/**
 * @param {string} s
 * @return {boolean}
 */
var isPalindrome = function(s) {
    let left=0;
    let right=s.length-1;
    let bool=true;
    function isAlnum(ch){
        let bool=false;
        if("a"<=ch && ch<="z" || "0"<=ch && ch<="9"){
            return bool=true;
        }
        return bool
        
    }
    while(left<=right){
        if(!isAlnum(s[left].toLowerCase())){
            left++;
        }    
        else if(!isAlnum(s[right].toLowerCase())){
            right--;
        }else{
            if(s[left].toLowerCase()!==s[right].toLowerCase()){
                bool=false;
                break;
            }
            left++;
            right--;
        }
    }

    return bool;
};