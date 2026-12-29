function uniteUnique(...arrs) {
  const unique = [];

  for (const nums of arrs) {
    for (let i = 0; i < nums.length; i++) {
      if (!(unique.includes(nums[i]))) {
        unique.push(nums[i]);
      }
    }
  }

  return unique;
}