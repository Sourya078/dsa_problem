/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maximumSubarraySum = function(nums, k) {
    let windowSum=0;
    let sum=0;
    let mp=new Map();
    for(let i=0;i<k;i++){
        let elem=nums[i];
        mp.set(elem,(mp.get(elem) || 0) + 1);
        windowSum+=elem;
    }
    if(mp.size===k){
        sum=windowSum;
    }
    for(let j=k;j<nums.length;j++){
        let outgoing=nums[j-k];
        let incoming=nums[j];
        windowSum-=outgoing;
        if(mp.get(outgoing)===1){
            mp.delete(outgoing);
        }else{
            mp.set(outgoing,mp.get(outgoing)-1);
        }
        windowSum+=incoming;
        mp.set(incoming,(mp.get(incoming) || 0) + 1);
        if(mp.size===k){
            sum=Math.max(sum,windowSum);
        }
    }
    return sum;    
};