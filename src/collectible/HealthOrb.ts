import type { Entity } from "../entities/Entity";
import type { Game } from "../game";
import { Collectible } from "./Collectible";

const healthOrbSprite = new Image();
healthOrbSprite.src = "/healthorb.png";

export class HealthOrb extends Collectible {
  value: number;

  constructor(dropBy: Entity, value: number) {
    super(dropBy.x, dropBy.y, 20);
    this.value = value;
    this.color = "#d60000ff";
    this.sprite = healthOrbSprite;
  }

  onPickup(receiver: Entity): void {
    receiver.applyHeal(this.value);
  }

  tick(game: Game, ctx: CanvasRenderingContext2D): void {
    this.draw(ctx);
  }
}
