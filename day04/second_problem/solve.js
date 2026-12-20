const fs = require("fs")

const input = fs.readFileSync(__dirname + '/input.txt', 'utf8').trim()
const lines = input.split('\r\n')

function cheapestInstruction() {
    const line = lines.join("")
    console.log(line.length)

    for (let p = 1; p <= line.length; p++) {
        const chunks = []
        let success = true

        for (let i = 0; i < line.length; i += p) {
            chunks.push(line.slice(i, i + p))
        }
        for (let j = 0; j < p; j++) {
            let x
            for (let ch of chunks) {
                if (ch[j] && ch[j] !== "?") {
                    if (!x) {
                        x = ch[j]
                    } else if (ch[j] !== x) {
                        success = false
                        break
                    }
                }
            }
            if (success === false) {
                break
            }
        }
        if (success !== false) {
            return p
        }
    }
}

console.log(cheapestInstruction())
