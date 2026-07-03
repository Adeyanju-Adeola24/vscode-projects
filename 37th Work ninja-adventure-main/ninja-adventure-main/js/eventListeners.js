window.addEventListener('keydown', (e) => {
  switch (e.key) {
    case 'w':
    case 'ArrowUp':
      if (player.isOnGround || player.velocity.y === 0) {
        player.velocity.y = -10
      }
      keys[e.key] = { pressed: true }
      break
    case 'a':
    case 'ArrowLeft':
    case 'd':
    case 'ArrowRight':
      keys[e.key] = { pressed: true }
      break
  }
})

window.addEventListener('keyup', (e) => {
  switch (e.key) {
    case 'w':
    case 'ArrowUp':
    case 'a':
    case 'ArrowLeft':
    case 'd':
    case 'ArrowRight':
      keys[e.key] = { pressed: false }
      break
  }
})
