export function bfs(grid = [], startNode, finishNode) {
  const queue = [];
  const visitedNodesInOrder = [];
  let found = false;

  startNode.isVisited = true;
  queue.push(startNode);

  while (!!queue.length) {
    let node = queue.shift();

    if (node.isWall) continue;

    const neighbors = getAllNeighbors(grid, node);

    for (const neighbor of neighbors) {
      neighbor.isVisited = true;
      neighbor.previousNode = node;
      visitedNodesInOrder.push(neighbor);
      queue.push(neighbor);

      if (neighbor === finishNode) {
        found = true;
        break;
      }
    }
    if(found) break;
  }

  return [visitedNodesInOrder, calculatePath(finishNode)];
}

function calculatePath(finishNode) {
  const shortestPathNodes = [];

  let currentNode = finishNode;

  while (currentNode !== null) {
    shortestPathNodes.push(currentNode);
    currentNode = currentNode.previousNode;
  }
  return shortestPathNodes;
}

function getAllNeighbors(grid = [], node) {
  const ROWS = grid.length;
  const COLS = grid[0].length;

  const { row, col } = node;
  const neighbors = [];

  if(row + 1 >= 0 && row + 1 < ROWS && col >= 0 && col < COLS &&
    !grid[row + 1][col].isVisited &&
    !grid[row + 1][col].isWall
  ) {
    neighbors.push(grid[row + 1][col]);
  }

  if (
    row - 1 >= 0 &&
    row - 1 < ROWS &&
    col >= 0 &&
    col < COLS &&
    !grid[row - 1][col].isWall &&
    !grid[row - 1][col].isVisited
  ) {
    neighbors.push(grid[row - 1][col]);
  }

  if (
    row >= 0 &&
    row < ROWS &&
    col - 1 >= 0 &&
    col - 1 < COLS &&
    !grid[row][col - 1].isWall &&
    !grid[row][col - 1].isVisited
  ) {
    neighbors.push(grid[row][col - 1]);
  }
  
  if (
    row >= 0 &&
    row < ROWS &&
    col + 1 >= 0 &&
    col + 1 < COLS &&
    !grid[row][col + 1].isWall &&
    !grid[row][col + 1].isVisited
  ) {
    neighbors.push(grid[row][col + 1]);
  }

  return neighbors;
}
