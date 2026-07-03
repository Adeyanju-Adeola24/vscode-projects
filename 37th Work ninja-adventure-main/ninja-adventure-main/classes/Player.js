class Player {
  constructor({ position, collisionBlocks }) {
    this.position = position
    this.velocity = { x: 0, y: 0 }
    this.width = 16
    this.height = 16
    this.collisionBlocks = collisionBlocks
    this.speed = 2
    this.gravity = 0.5
    this.isOnGround = false
    this.facingRight = true
    this.color = '#00ff00'
  }

  draw() {
    if (!ctx) return
    ctx.fillStyle = this.color
    ctx.fillRect(this.position.x, this.position.y, this.width, this.height)
    ctx.fillStyle = '#ffffff'
    ctx.font = '8px monospace'
    ctx.fillText('P', this.position.x + 4, this.position.y + 12)
  }

  update() {
    this.position.x += this.velocity.x
    this.checkHorizontalCollisions()
    this.applyGravity()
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
        } else if (this.velocity.x > 0) {
          this.position.x = block.position.x - this.width
        }
      }
    }
  }

  applyGravity() {
    this.velocity.y += this.gravity
    this.position.y += this.velocity.y
  }

  checkVerticalCollisions() {
    this.isOnGround = false
    for (const block of this.collisionBlocks) {
      if (this.position.x < block.position.x + block.width &&
          this.position.x + this.width > block.position.x &&
          this.position.y < block.position.y + block.height &&
          this.position.y + this.height > block.position.y) {
        if (this.velocity.y > 0) {
          this.position.y = block.position.y - this.height
          this.velocity.y = 0
          this.isOnGround = true
        } else if (this.velocity.y < 0) {
          this.position.y = block.position.y + block.height
          this.velocity.y = 0
        }
      }
    }
  }
}
