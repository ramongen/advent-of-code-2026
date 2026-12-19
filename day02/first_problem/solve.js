const fs = require("fs")

const input = fs.readFileSync(__dirname + '/input.txt', 'utf8').trim()
const sequence = "roygbv"

let current = "r"
let result = 0

for (let next of input) {
    const t = sequence.split(current)
    const t2 = t[1] + sequence
    result += t2.indexOf(next) + 1
    current = next
}

console.log(result)
