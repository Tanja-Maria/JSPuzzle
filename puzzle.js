// Select all tiles

const tiles = document.querySelectorAll("td");
// console.log(tiles);

// Check, if a tile has an empty neighbour, return is either true or false
const hasEmptyNeighbour = (tile) => {
  // Select the column: 0, 1, 2 or 3
  const tileColumn = tile.cellIndex;
  // console.log(tile);
  // console.log(tileColumn);
  // Select the row: 0, 1, 2 or 3
  const tileRow = tile.parentElement.rowIndex;;
  // console.log(tileRow);
  // Select the empty tile and get index of the column and row
  const emptyTile = document.querySelector(".empty");
  const emptyTileColumn = emptyTile.cellIndex;
  const emptyTileRow = emptyTile.parentElement.rowIndex;
  // console.log(emptyTileColumn, emptyTileRow);
  // Return true, if the tile is next to the empty tile, either same column
  // or same row, but one row or column away, therefore +1 or -1
  return (tileColumn === emptyTileColumn && tileRow === emptyTileRow - 1 ||
          tileColumn === emptyTileColumn && tileRow === emptyTileRow + 1 ||
          tileRow === emptyTileRow && tileColumn === emptyTileColumn - 1 ||
          tileRow === emptyTileRow && tileColumn === emptyTileColumn + 1
  )
}

// console.log(hasEmptyNeighbour(tiles[11]));

const moveTile = (movingTile) => {
  const emptyTile = document.querySelector(".empty");
  // console.log(movingTile);
  // console.log(emptyTile);
  // empty tile gets the number of the moving tile
  emptyTile.innerHTML = movingTile.innerHTML;
  // remove empty class from the empty tile
  emptyTile.classList.remove("empty");
  // moving tile looses its number
  movingTile.innerHTML = "";
  // add empty class to moving tile
  movingTile.classList.add("empty");
}

// console.log(moveTile(tiles[11]));

// Check if a player wins
const checkWin = () => {
  // Select all tiles
  const currentTiles = document.querySelectorAll("td");
  // console.log(currentTiles);
  // Create an array with all tiles
  const tilesArray = Array.from(currentTiles);
  // console.log(tilesArray);
  const tilesValues = tilesArray.map((tile) =>
    // get the innerHTML/Number of each tile, remove NaN values
    Number.parseInt(tile.innerHTML, 10)).filter((value) => (!Number.isNaN(value)));
  // Get all values of the tiles without NaN values and join them as a string
    const tilesValuesAsString = tilesValues.join(',');
  // console.log(tilesValuesAsString);
  // Sort the values of the tiles and get an array of the numbers
  const winningCombination = tilesValues.sort((a,b) => a - b)
  // console.log(winningCombination);
  const winningCombinationAsString = winningCombination.join(",");
  // console.log(winningCombinationAsString);
  if (tilesValuesAsString === winningCombinationAsString) {
  alert("You won!");
  // console.log(tilesValuesAsString);
  // console.log(winningCombinationAsString);
  }
}

// console.log(checkWin());

// Add an event listener to each tile
tiles.forEach((tile) => {
  // console.log(tile);
  tile.addEventListener("click", () => {
    // console.log(tile);
    if (hasEmptyNeighbour(tile)) {
      moveTile(tile);
      checkWin();
    }
  })
})

const getHint = document.querySelector("#show-hint");
// console.log(getHint);
getHint.addEventListener("click", () => {
  const showHint = document.querySelector(".hint");
  // console.log(showHint);
  showHint.classList.remove("hint");
})
