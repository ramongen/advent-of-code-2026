const fs = require("fs")

const input = fs.readFileSync(__dirname + '/input.txt', 'utf8').trim()
const lines = input.split('\r\n')
const grid = lines.map(l => l.split(""))

let squares = 0

function checkMoves(moves) {
    return moves[0] >= 0 && moves[0] < grid.length && moves[1] >= 0 && moves[1] < grid.length
}

function crawlMap() {
   for (let i = 0; i < grid.length; i++) {
       for (let j = 0; j < grid.length; j++) {
           if (grid[i][j] === "#") {
               for (let x = 1; x < grid.length; x++) {
                   for (let y = 0; y < grid.length; y++) {
                       const move1 = [i+y, j+x]
                       const move2 = [move1[0] + x, move1[1] - y]
                       const move3 = [move2[0] - y, move2[1] - x]
                       const move4 = [move3[0] - x, move3[1] + y]

                       if (checkMoves(move1) && checkMoves(move2) && checkMoves(move3) && checkMoves(move4)) {
                           if (grid[move1[0]][move1[1]] === "#" && grid[move2[0]][move2[1]] === "#" && grid[move3[0]][move3[1]] === "#" && grid[move4[0]][move4[1]] === "#") {
                               squares += 1
                           }
                       }
                   }
               }
           }
       }
   }
   return console.log(squares)
}

crawlMap()
