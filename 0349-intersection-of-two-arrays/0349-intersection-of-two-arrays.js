/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number[]}
 */
var intersection = function(nums1, nums2) {
    let res=new Set();
    for(let val of nums2){
        if(nums1.includes(val)){
            res.add(val);
        }
    }
    return Array.from(res);
};