import type { Entity } from "../entities/Entity";
import type { Game } from "../game";
import { Collectible } from "./Collectible";

export class Chest extends Collectible {
  constructor(dropBy: Entity) {
    super(dropBy.x, dropBy.y, 12);
    this.color = "#025cc3ff";

    this.mergable = true;
    this.maxMergeDistance = 1000;
    this.countToMerge = 5;
  }

  onPickup(receiver: Entity): void {
    alert("Chest pickup");
  }

  tick(game: Game, ctx: CanvasRenderingContext2D): void {
    this.draw(ctx);
  }

  // merge(collectibles: this[]): void {  }
}
