function largestOfAll(numArrs) {
  const largestNums = [];
  
  for (const nums of numArrs) {
    let largest = -Infinity;

    for (let i = 0; i < nums.length; i++) {
      largest = Math.max(largest, nums[i]);
    }
    
    largestNums.push(largest);
  }

  return largestNums;
}