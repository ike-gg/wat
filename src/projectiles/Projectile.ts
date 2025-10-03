import { Coordinate } from "../classes/Coordinate";
import type { Entity } from "../entities/Entity";
import type { Game } from "../game";

export class Projectile extends Coordinate {
  speed = 6;
  width = 8;
  height = 24;
  damage = 5;

  spawnX: number;
  spawnY: number;
  spawnTime: number;

  x: number;
  y: number;

  dx = 0;
  dy = 0;

  color = "#fcba03";
  opacity = 1;
  source: Entity;

  hitTargets = new Set<Entity>();
  maxTargets = 1;

  distance = 100;
  time = 5000;
  sprite: HTMLImageElement | null = null;

  target: Entity | null = null;

  kind: "moving" | "stationary" = "moving";
  shape: "circle" | "rect" = "rect";

  onHit: ((target: Entity) => void) | null = null;

  get toDelete(): boolean {
    const dx = this.spawnX - this.x;
    const dy = this.spawnY - this.y;
    const distanceTravelled = Math.hypot(dx, dy);

    const shouldRemoveDueToDistance =
      distanceTravelled >= this.distance ? true : false;

    const shouldRemoveDueToTime =
      new Date().getTime() >= this.spawnTime + this.time;

    const shouldRemoveDueToTarget = this.target?.isDead ?? false;

    const shouldRemoveDueToHitTarget = this.hitTargets.size >= this.maxTargets;

    return (
      shouldRemoveDueToDistance ||
      shouldRemoveDueToTime ||
      shouldRemoveDueToTarget ||
      shouldRemoveDueToHitTarget
    );
  }

  constructor(source: Entity) {
    super(source.x, source.y);

    this.spawnTime = new Date().getTime();
    this.source = source;

    this.spawnX = source.x;
    this.spawnY = source.y;

    this.x = source.x;
    this.y = source.y;
  }

  draw(ctx: CanvasRenderingContext2D) {
    if (this.sprite) {
      if (this.kind === "stationary") {
        const offset = this.width;

        ctx.globalAlpha = this.opacity;
        ctx.drawImage(
          this.sprite,
          this.x - offset,
          this.y - offset,
          this.width * 2,
          this.width * 2
        );
        ctx.restore();
        ctx.globalAlpha = 1;
      }
      if (this.kind === "moving") {
        const angle = Math.atan2(this.dy, this.dx) + Math.PI / 2;

        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(angle);
        ctx.drawImage(
          this.sprite,
          -this.width / 2,
          -this.height / 2,
          this.width,
          this.height
        );
        ctx.restore();
      }
    } else {
      if (this.kind === "stationary") {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.width, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.strokeStyle = this.color;
        ctx.lineWidth = 1;
        ctx.fill();
        ctx.stroke();
      }
      if (this.kind === "moving") {
        if (this.shape === "rect") {
          ctx.beginPath();
          ctx.moveTo(
            this.x - (this.height * this.dx) / 2,
            this.y - (this.height * this.dy) / 2
          );
          ctx.lineTo(
            this.x + (this.height * this.dx) / 2,
            this.y + (this.height * this.dy) / 2
          );
          ctx.strokeStyle = this.color;
          ctx.lineWidth = this.width;
          ctx.stroke();
        }

        if (this.shape === "circle") {
          ctx.fillStyle = this.color;
          ctx.beginPath();
          ctx.arc(this.x, this.y, this.width, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
  }

  _drawRoot(ctx: CanvasRenderingContext2D) {
    ctx.fillStyle = "red";
    ctx.beginPath();
    ctx.arc(this.x, this.y, 4, 0, Math.PI * 2);
    ctx.fill();
  }

  tick(game: Game, ctx: CanvasRenderingContext2D) {
    if (this.target) {
      const { dx, dy } = this.getRelativeData(this.target);
      this.dx = dx;
      this.dy = dy;
    }

    const newX = this.x + this.dx * this.speed;
    const newY = this.y + this.dy * this.speed;

    this.x = newX;
    this.y = newY;

    this.draw(ctx);
  }

  getRelativeData(target: Entity | Projectile) {
    let dx = target.x - this.x;
    let dy = target.y - this.y;

    const distance = Math.hypot(dx, dy);

    dx /= distance;
    dy /= distance;

    return { target, dx, dy, distance };
  }
}
