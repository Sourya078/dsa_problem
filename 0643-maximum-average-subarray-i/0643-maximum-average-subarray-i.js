/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var findMaxAverage = function(nums, k) {
    let windowSum=0;
    let sum=-Infinity;
    for(let i=0;i<k;i++){
        windowSum+=nums[i];
    }
    sum=windowSum;
    for(let j=k;j<nums.length;j++){
        windowSum+=nums[j]-nums[j-k];
        sum=Math.max(sum,windowSum);
    }
    return sum/k;
};