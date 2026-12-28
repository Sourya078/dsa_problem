/**
 * @param {number[]} piles
 * @param {number} h
 * @return {number}
 */
var minEatingSpeed = function(piles, h) {
    let low=1;
    let high=Math.max(...piles);
    while(low<high){
        let mid=low+Math.floor((high-low)/2);
        let hours=0;
        for(let i=0;i<piles.length;i++){
            hours+=Math.ceil(piles[i]/mid);
        }
        if(hours>h){
            low=mid+1;
        }else{
            high=mid;
        }
    }
    return low;
};