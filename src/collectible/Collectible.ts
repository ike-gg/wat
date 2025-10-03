import { Coordinate } from "../classes/Coordinate";
import { Entity } from "../entities/Entity";
import type { Game } from "../game";

export abstract class Collectible extends Coordinate {
  x: number;
  y: number;
  radius: number;

  color = "#51ff00ff";
  sprite: HTMLImageElement | null = null;

  toDelete = false;

  mergable = false;
  countToMerge: number = 5;
  maxMergeDistance: number = 50;

  constructor(x: number, y: number, radius: number) {
    super(x, y);

    const padding = 35;

    const offsetX = Math.random() * (padding * 2) - padding;
    const offsetY = Math.random() * (padding * 2) - padding;

    this.x = x + offsetX;
    this.y = y + offsetY;
    this.radius = radius;
  }

  draw(ctx: CanvasRenderingContext2D) {
    if (this.sprite) {
      const offset = this.radius / 2;
      ctx.drawImage(
        this.sprite,
        this.x - offset,
        this.y - offset,
        this.radius,
        this.radius
      );
    } else {
      ctx.fillStyle = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  performMerge(collectibles: this[], game: Game) {
    if (!this.merge) return;

    const nearestCollectibles = collectibles
      .filter((collectible) => !collectible.toDelete)
      .filter((collectible) => this.constructor === collectible.constructor)
      .map((collectible) => this.getRelativePosition(collectible))
      .filter((target) => target.distance <= this.maxMergeDistance)
      .sort((a, b) => a.distance - b.distance)
      .slice(0, this.countToMerge)
      .map((target) => target.entity);

    if (nearestCollectibles.length !== this.countToMerge) return;

    this.merge(nearestCollectibles, game);
  }

  merge?(collectibles: this[], game: Game): void;

  performPickup(receiver: Entity, game: Game) {
    const { distance } = receiver.getRelativePosition(this);
    if (distance >= receiver.pickupRange) return;
    this.onPickup(receiver, game);
    this.toDelete = true;
  }

  protected abstract onPickup(receiver: Entity, game: Game): void;

  abstract tick(game: Game, ctx: CanvasRenderingContext2D): void;
}
