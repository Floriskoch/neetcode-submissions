class Solution {
    /**
     * @param {number} target
     * @param {number[]} position
     * @param {number[]} speed
     * @return {number}
     */
    carFleet(target: number, position: number[], speed: number[]): number {
        const zippedCars: { p: number, s: number, a: number }[] = []

        for (let i = 0; i < position.length; i++) {
            const p = position[i]
            const s = speed[i]
            const a = (target - p) / s

            zippedCars.push({ p, s, a })
        }

        zippedCars.sort((a, b) => b.p - a.p)

        let currentArrivalTime = 0
        let currentFleet = []
        const fleets = []

        for (let j = 0; j < zippedCars.length; j++) {
            const car = zippedCars[j]

            if (j == 0) {
                currentArrivalTime = car.a
                currentFleet.push(car)
            } else if (car.a <= currentArrivalTime) {
                currentFleet.push(car)
            } else {
                fleets.push(currentFleet)
                currentArrivalTime = car.a
                currentFleet = []
                currentFleet.push(car)
            }
        }

        fleets.push(currentFleet)

        return fleets.length
    }
}
