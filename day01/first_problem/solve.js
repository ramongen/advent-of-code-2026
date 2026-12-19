const fs = require("fs")

const input = fs.readFileSync(__dirname + '/input.txt', 'utf8').trim()
const lines = input.split('\r\n')

const m = new Map()

lines.map((l) => m.set(l, (m.get(l) || 0) + 1))
sorted = [...m.entries()].sort((a, b) => b[1] - a[1])

console.log(+sorted[0][0] * +sorted[1][0] * +sorted[2][0])
