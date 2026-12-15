class Solution {
    /**
     * @param {string[]} tokens
     * @return {number}
     */
    evalRPN(tokens: string[]): number {
        const numberStack: number[] = []

        for (let i = 0; i < tokens.length; i++) {
            const token = tokens[i]

            if (!isNaN(Number(token))) {
                numberStack.push(Number(token))
            } else {
                const lastNumber = numberStack.pop()
                const beforeLastNumber = numberStack.pop()

                if (token === '+') {
                    numberStack.push(beforeLastNumber + lastNumber)
                } else if (token === '-') {
                    numberStack.push(beforeLastNumber - lastNumber)
                } else if (token === '*') {
                    numberStack.push(beforeLastNumber * lastNumber)
                } else if (token === '/') {
                    numberStack.push(Math.trunc(beforeLastNumber / lastNumber))
                } else {
                    throw new Error('invalid input')
                }
            }
        }

        return numberStack[0]
    }
}
