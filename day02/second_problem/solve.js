const fs = require("fs")

let input = fs.readFileSync(__dirname + '/input.txt', 'utf8').trim()
const sequence = "roygbv"

let current = "r"
let reordered = ""
let result = 0

function longestDistance(c) {
    if (!input.length) return console.log(result)
    let x = input.indexOf(c)

    if (x !== -1) {
        let t = sequence.split(current)
        let t2 = t[1] + sequence
        result += t2.indexOf(c) + 1
        current = c

        reordered += input[x]
        input = input.slice(0, x) + input.slice(x + 1)
        longestDistance(c)
    } else {
        let t = sequence.split(c)
        let reversed = t[0].split("").reverse().join("") + t[1].split("").reverse().join("")
        let nextBest = reversed[0]
        longestDistance(nextBest)
    }
}

longestDistance(current)
