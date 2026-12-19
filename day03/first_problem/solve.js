const fs = require("fs")

const input = fs.readFileSync(__dirname + '/input.txt', 'utf8').trim()
const lines = input.split('\r\n')
const grid = lines.map(l => l.split(""))

let squares = 0

function crawlMap(currentWidth) {
    if (currentWidth >= grid.length) return console.log(squares)

    for (let i = 0; i < grid.length && i + currentWidth < grid.length; i++) {

        for (let j = 0; j < grid.length && j + currentWidth < grid.length; j++) {
            let corners = [
                grid[i][j],
                grid[i][j + currentWidth],
                grid[i + currentWidth][j],
                grid[i + currentWidth][j + currentWidth]
            ]
            if (corners.every(v => v === "#")) squares += 1
        }
    }
    crawlMap(currentWidth + 1)
}

crawlMap(2)
