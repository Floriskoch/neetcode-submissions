class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights: number[]): number {
        let leftPointer = 0
        let rightPointer = heights.length - 1
        let maxWaterVolume = 0

        while (leftPointer < rightPointer) {
            let width = rightPointer - leftPointer
            let leftHeight = heights[leftPointer]
            let rightHeight = heights[rightPointer]
            let waterVolume =  Math.min(leftHeight, rightHeight) * width

            maxWaterVolume = Math.max(maxWaterVolume, waterVolume)

            if (leftHeight < rightHeight) {
                leftPointer++
            } else {
                rightPointer--
            }
        }

        return maxWaterVolume
    }
}
