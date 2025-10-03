import type { Coordinate, RelativePostion } from "../classes/Coordinate";
import type { Game } from "../game";
import type { Cursor } from "./Cursor";
import { Enemy } from "./Enemy";
import { Entity } from "./Entity";

const playerSprite = new Image();
playerSprite.src = "/player.png";

export class Player extends Entity {
  keys: Set<string>;

  mousex: number = 0;
  mousey: number = 0;

  mousedx: number = 0;
  mousedy: number = 0;

  cursor: Cursor | null = null;

  constructor(game: Game) {
    super(window.innerWidth / 2, window.innerHeight / 2, 30);
    this.keys = new Set();
    this.color = "blue";
    this.name = "wuh";
    this.movementSpeed = 1.5;
    this.faction = "player";
    this.attackSpeed = 5;
    this.sprite = playerSprite;

    addEventListener("keydown", (e) => this.keys.add(e.key.toLowerCase()));
    addEventListener("keyup", (e) => this.keys.delete(e.key.toLowerCase()));
    addEventListener("mousemove", (e) => {
      let dx = e.clientX - this.x;
      let dy = e.clientY - this.y;

      const distance = Math.hypot(dx, dy) || 1;
      dx /= distance;
      dy /= distance;

      this.mousedx = dx;
      this.mousedy = dy;

      this.mousex = e.clientX;
      this.mousey = e.clientY;
    });
  }

  onDeath(game: Game): void {
    // alert("L");
  }

  drawLineToTarget(
    ctx: CanvasRenderingContext2D,
    target: RelativePostion<Coordinate>
  ) {
    const { entity, pointBetween } = target;
    ctx.beginPath();
    ctx.moveTo(this.x, this.y);
    ctx.lineTo(entity.x, entity.y);
    ctx.strokeStyle = "pink";
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.font = `16px Comic Sans MS`;
    ctx.fillStyle = "gray";
    ctx.textAlign = "center";
    ctx.fillText("srodek", pointBetween.x, pointBetween.y);
  }

  drawXpBar(ctx: CanvasRenderingContext2D) {
    const { nextLevelProgress } = this.getLevelData();

    const height = 30;
    const progressWidth = ctx.canvas.width * nextLevelProgress;

    ctx.fillStyle = "#5c5c5cff";
    ctx.fillRect(0, ctx.canvas.height - height, ctx.canvas.width, height);

    ctx.fillStyle = "blue";
    ctx.fillRect(0, ctx.canvas.height - height, progressWidth, height);

    ctx.font = `${height}px Comic Sans MS`;
    ctx.fillStyle = "white";
    ctx.textAlign = "center";
    ctx.fillText(
      `Level: ${this.level} --- Next level: ${
        this.getLevelData().totalExperienceToNextLevel
      } --- Total Experience: ${this.experience}`,
      ctx.canvas.width / 2,
      ctx.canvas.height - height / 10
    );
  }

  tick(game: Game, ctx: CanvasRenderingContext2D) {
    this.dx = 0;
    this.dy = 0;

    if (this.keys.has("arrowleft") || this.keys.has("a")) this.dx = -1;
    if (this.keys.has("arrowright") || this.keys.has("d")) this.dx = 1;
    if (this.keys.has("arrowup") || this.keys.has("w")) this.dy = -1;
    if (this.keys.has("arrowdown") || this.keys.has("s")) this.dy = 1;

    if (this.keys.has("escape")) {
      this.keys.delete("escape");
      alert("pause");
    }

    if (this.dx || this.dy) {
      const len = Math.hypot(this.dx, this.dy);
      this.dx = this.dx / len;
      this.dy = this.dy / len;
    }

    const isSprint = this.keys.has("shift");

    const nearestEnemy = [...game.scene.entities]
      .filter((ent) => ent instanceof Enemy)
      .map((entity) => this.getRelativePosition(entity))
      .sort((a, b) => a.distance - b.distance)
      .at(0);

    // const nearestCollectible = [...game.scene.collectibles]
    //   .map((collectible) => this.getRelativeData(collectible))
    //   .sort((a, b) => a.distance - b.distance)
    //   .at(0);

    // [...game.scene.collectibles]
    //   .map((collectible) => this.getRelativePosition(collectible))
    //   .forEach((collectible) => this.drawLineToTarget(ctx, collectible));

    this.move(isSprint, [...game.scene.entities]);
    this.draw(ctx);
    this.drawHpBar(ctx);
    this.drawName(ctx);
    this.drawPickupRange(ctx);
    this.drawXp(ctx);
    this.drawXpBar(ctx);

    // nearestEnemy && this.drawLineToTarget(ctx, nearestEnemy.target as Entity);
    // nearestCollectible &&

    this.weapons.forEach((weapon) => weapon.performAttack(game, nearestEnemy));
  }
}
