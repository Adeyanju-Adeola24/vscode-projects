const collisionBlocks = []
const backgroundBlocks = []

function parseCollisions(collisionData, blockSize = 16) {
  const blocks = []
  const cols = 32
  collisionData.forEach((symbol, index) => {
    if (symbol !== 0) {
      const x = (index % cols) * blockSize
      const y = Math.floor(index / cols) * blockSize
      blocks.push(new CollisionBlock({ position: { x, y }, size: blockSize }))
    }
  })
  return blocks
}

function parseBackground(collisionData, blockSize = 16) {
  const blocks = []
  const cols = 32
  collisionData.forEach((symbol, index) => {
    if (symbol !== 0) {
      const x = (index % cols) * blockSize
      const y = Math.floor(index / cols) * blockSize
      blocks.push({ position: { x, y }, size: blockSize })
    }
  })
  return blocks
}
