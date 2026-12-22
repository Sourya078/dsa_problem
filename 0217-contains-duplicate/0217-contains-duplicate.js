/**
 * @param {number[]} nums
 * @return {boolean}
 */
var containsDuplicate = function(nums) {
    let res=new Set(nums);
    if(!(res.size===nums.length)){
        return true;
    }else{
        return false;
    }
};