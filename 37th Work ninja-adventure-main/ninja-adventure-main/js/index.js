const canvas = document.querySelector('canvas')
const ctx = canvas.getContext('2d')
canvas.width = 1024
canvas.height = 576

const scale = 4
const tileSize = 16
const cols = 32

const collisionBlocks = parseCollisions(l_Collisions, tileSize)

const player = new Player({
  position: { x: 50, y: 200 },
  collisionBlocks: collisionBlocks
})

const monsters = [
  new Monster({
    position: { x: 300, y: 200 },
    collisionBlocks: collisionBlocks
  }),
  new Monster({
    position: { x: 500, y: 150 },
    collisionBlocks: collisionBlocks
  })
]

const hearts = [
  new Heart({ position: { x: 150, y: 180 } }),
  new Heart({ position: { x: 400, y: 130 } })
]

const keys = {
  w: { pressed: false },
  a: { pressed: false },
  s: { pressed: false },
  d: { pressed: false },
  ArrowUp: { pressed: false },
  ArrowLeft: { pressed: false },
  ArrowDown: { pressed: false },
  ArrowRight: { pressed: false }
}

const background = new Image()
background.src = './images/background.png'

let camera = { x: 0, y: 0 }
let score = 0

function gameLoop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height)

  if (background.complete) {
    ctx.drawImage(background, 0, 0, canvas.width, canvas.height)
  } else {
    ctx.fillStyle = '#1a1a2e'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
  }

  collisionBlocks.forEach(block => block.draw())

  if (keys.d.pressed) {
    player.velocity.x = player.speed
    player.facingRight = true
  } else if (keys.a.pressed) {
    player.velocity.x = -player.speed
    player.facingRight = false
  } else {
    player.velocity.x = 0
  }

  player.update()

  monsters.forEach(monster => {
    monster.update()
    if (!player.isOnGround) {
      if (player.position.x < monster.position.x + monster.width &&
          player.position.x + player.width > monster.position.x &&
          player.position.y + player.height > monster.position.y &&
          player.position.y < monster.position.y + monster.height) {
        if (player.velocity.y > 0 && player.position.y + player.height - monster.position.y < 10) {
          monsters.splice(monsters.indexOf(monster), 1)
          score += 100
        }
      }
    }
  })

  hearts.forEach(heart => {
    heart.draw()
    if (!heart.collected &&
        player.position.x < heart.position.x + heart.width &&
        player.position.x + player.width > heart.position.x &&
        player.position.y < heart.position.y + heart.height &&
        player.position.y + player.height > heart.position.y) {
      heart.collected = true
      score += 50
    }
  })

  ctx.fillStyle = '#ffffff'
  ctx.font = '16px monospace'
  ctx.fillText(`Score: ${score}`, 16, 32)
  ctx.fillText('Arrow Keys: Move | Up: Jump', 16, 56)

  requestAnimationFrame(gameLoop)
}

gameLoop()
