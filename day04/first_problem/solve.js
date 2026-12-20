const fs = require("fs")

const input = fs.readFileSync(__dirname + '/input.txt', 'utf8').trim()
const lines = input.split('\r\n')

function findCombinations(str, len) {
    if (len === 0) return [""]
    const result = []

    for (const c of str) {
        for (const r of findCombinations(str, len - 1)) {
            result.push(c + r)
        }
    }

    return result
}

function checkInstructions(instructions, origin) {
    for (const i of instructions) {
        let t = ""
        let success = true

        do {
            t += i
        } while (t.length < origin.length)

        for (let j = 0; j < origin.length; j++) {
            if (origin[j] !== "?" && origin[j] !== t[j]) {
                success = false
                break
            }
        }

        if (success) return i
    }
}

function cheapestInstruction() {
    let total = 0
    for (let i = 0; i < lines.length; i++) {
        const line = lines[i]
        let str = ""
        let origin = line.split("")

        for (let c of line) {
            if (c !== "?" && !str.includes(c)) str += c
        }

        if (!str.length) {
            total += 1
        }

        for (let j = 1; j <= line.length && str.length; j++) {
            const combos = findCombinations(str, j)
            const goodInstruction = checkInstructions(combos, origin)
            if (goodInstruction) {
                console.log(goodInstruction)
                total += goodInstruction.length
                break
            }
        }
    }

    console.log(total)
}

cheapestInstruction()
