class Monster {
  constructor({ position, collisionBlocks }) {
    this.position = position
    this.velocity = { x: -1, y: 0 }
    this.width = 16
    this.height = 16
    this.collisionBlocks = collisionBlocks
    this.gravity = 0.5
    this.color = '#ff0000'
    this.direction = -1
  }

  draw() {
    if (!ctx) return
    ctx.fillStyle = this.color
    ctx.fillRect(this.position.x, this.position.y, this.width, this.height)
    ctx.fillStyle = '#ffffff'
    ctx.font = '8px monospace'
    ctx.fillText('M', this.position.x + 3, this.position.y + 12)
  }

  update() {
    this.position.x += this.velocity.x
    this.checkHorizontalCollisions()
    this.velocity.y += this.gravity
    this.position.y += this.velocity.y
    this.checkVerticalCollisions()
  }

  checkHorizontalCollisions() {
    for (const block of this.collisionBlocks) {
      if (this.position.x < block.position.x + block.width &&
          this.position.x + this.width > block.position.x &&
          this.position.y < block.position.y + block.height &&
          this.position.y + this.height > block.position.y) {
        if (this.velocity.x < 0) {
          this.position.x = block.position.x + block.width
          this.velocity.x = 1
        } else if (this.velocity.x > 0) {
          this.position.x = block.position.x - this.width
          this.velocity.x = -1
        }
      }
    }
  }

  checkVerticalCollisions() {
    for (const block of this.collisionBlocks) {
      if (this.position.x < block.position.x + block.width &&
          this.position.x + this.width > block.position.x &&
          this.position.y < block.position.y + block.height &&
          this.position.y + this.height > block.position.y) {
        if (this.velocity.y > 0) {
          this.position.y = block.position.y - this.height
          this.velocity.y = 0
        } else if (this.velocity.y < 0) {
          this.position.y = block.position.y + block.height
          this.velocity.y = 0
        }
      }
    }
  }
}
