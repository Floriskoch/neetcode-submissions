class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height: number[]): number {
        let leftPointer = 0
        let rightPointer = height.length - 1

        let leftMax = height[leftPointer]
        let rightMax = height[rightPointer]

        let water = 0

        while (leftPointer < rightPointer) {
            if (leftMax < rightMax) {
                leftPointer += 1
                leftMax = Math.max(leftMax, height[leftPointer])
                water += leftMax - height[leftPointer]
            } else {
                rightPointer -= 1
                rightMax = Math.max(rightMax, height[rightPointer])
                water += rightMax - height[rightPointer]
            }
        }

        return water
    }
}
