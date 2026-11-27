class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums: number[]): number[][] {
        const sortedNums = nums.sort((a,b) => a - b)
        const output = []
        
        for (let i = 0; i < sortedNums.length; i++) {
            let target = sortedNums[i]
            let leftPointer = i + 1
            let rightPointer = sortedNums.length - 1

            if (i > 0 && sortedNums[i] === sortedNums[i - 1]) continue;

            while (leftPointer < rightPointer) {
                const total = sortedNums[i] + sortedNums[leftPointer] + sortedNums[rightPointer]

                if (total > 0) {
                    rightPointer -= 1
                } else if (total < 0) {
                    leftPointer += 1
                } else {
                    output.push([target, sortedNums[leftPointer], sortedNums[rightPointer]])
                    
                    rightPointer -= 1
                    leftPointer += 1

                    while (leftPointer < rightPointer && sortedNums[leftPointer] === sortedNums[leftPointer - 1]) {
                        leftPointer++;
                    }

                    while (leftPointer < rightPointer && sortedNums[rightPointer] === sortedNums[rightPointer + 1]) {
                        rightPointer--;
                    }
                }
            }
        }

        return output
    }
}
