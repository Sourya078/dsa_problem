/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number[]}
 */
var intersection = function(nums1, nums2) {
    let res=new Set(nums1);
    let res1=new Set();
    for(let val of nums2){
        if(res.has(val)){
            res1.add(val);
        }
    }
    res3=Array.from(res1);
    return res3;
};