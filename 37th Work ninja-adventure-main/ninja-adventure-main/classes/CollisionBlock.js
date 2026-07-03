class CollisionBlock {
  constructor({ position, size = 16 }) {
    this.position = position
    this.width = size
    this.height = size
  }

  draw() {
    if (!ctx) return
    ctx.fillStyle = 'rgba(255, 0, 0, 0)'
    ctx.fillRect(this.position.x, this.position.y, this.width, this.height)
  }
}
