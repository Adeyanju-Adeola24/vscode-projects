class Heart {
  constructor({ position }) {
    this.position = position
    this.width = 16
    this.height = 16
    this.collected = false
    this.color = '#ff69b4'
  }

  draw() {
    if (this.collected || !ctx) return
    ctx.fillStyle = this.color
    ctx.font = '14px sans-serif'
    ctx.fillText('♥', this.position.x, this.position.y + 14)
  }
}
