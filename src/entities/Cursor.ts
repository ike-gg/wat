import type { Game } from "../game";
import { Entity } from "./Entity";
import type { Player } from "./Player";

export class Cursor extends Entity {
  player: Player;

  constructor(player: Player) {
    super(0, 0, 5);
    this.player = player;
    this.faction = "neutral";
    this.movementSpeed = 1;
  }

  onDeath(game: Game): void {}

  tick(game: Game, ctx: CanvasRenderingContext2D): void {
    let dx = this.player.mousex - this.x;
    let dy = this.player.mousey - this.y;

    const distance = Math.hypot(dx, dy) || 1;
    dx /= distance;
    dy /= distance;

    const movementSpeed = distance / 10;

    this.movementSpeed = movementSpeed;

    this.dx = dx;
    this.dy = dy;

    if (this.dx || this.dy) {
      const len = Math.hypot(this.dx, this.dy);
      this.dx = this.dx / len;
      this.dy = this.dy / len;
    }

    this.move(false);
    // this.draw(ctx);
  }
}
