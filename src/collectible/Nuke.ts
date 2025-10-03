import type { Entity } from "../entities/Entity";
import type { Game } from "../game";
import { Collectible } from "./Collectible";

const nukeSprite = new Image();
nukeSprite.src = "/fish.png";

export class Nuke extends Collectible {
  constructor(dropBy: Entity) {
    super(dropBy.x, dropBy.y, 64);
    this.color = "#2c0d34ff";
    this.sprite = nukeSprite;
  }

  onPickup(receiver: Entity, game: Game): void {
    [...game.scene.entities]
      .filter((entity) => entity.faction === "enemy")
      .forEach((enemy) => enemy.kill());
  }

  tick(game: Game, ctx: CanvasRenderingContext2D): void {
    this.draw(ctx);
  }
}
