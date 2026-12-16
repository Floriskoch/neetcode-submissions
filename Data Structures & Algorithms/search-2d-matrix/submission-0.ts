class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix: number[][], target: number): boolean {
        let left = 0
        let right = matrix.length - 1

        while (left <= right) {
            const mid = Math.floor((left + right) / 2)
            const row = matrix[mid]

            if (target < row[0]) {
                right = mid - 1
            } else if (target > row[row.length - 1]) {
                left = mid + 1
            } else {
                return this.searchRow(matrix[mid], target)
            }
        }

        return false
    }

    searchRow(row: number[], target: number): boolean {
        let left = 0
        let right = row.length - 1

        while (left <= right) {
            const mid = Math.floor((left + right) / 2)

            if (target < row[mid]) {
                right = mid - 1
            } else if (target > row[mid]) {
                left = mid + 1
            } else {
                return true
            }
        }

        return false
    }
}
