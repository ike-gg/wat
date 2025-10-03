import type { Coordinate } from "../classes/Coordinate";
import type { Entity } from "../entities/Entity";
import type { Game } from "../game";
import { Collectible } from "./Collectible";

const experienceOrbSprite = new Image();
experienceOrbSprite.src = "/experienceorb.png";

export class ExperienceOrb extends Collectible {
  value: number;

  constructor(dropBy: Coordinate, value: number) {
    super(dropBy.x, dropBy.y, 12);
    this.value = value;
    this.color = "#025cc3ff";
    this.sprite = experienceOrbSprite;

    this.mergable = true;
    this.maxMergeDistance = 50;
    this.countToMerge = 5;
  }

  onPickup(receiver: Entity): void {
    receiver.addExperience(this.value);
  }

  tick(game: Game, ctx: CanvasRenderingContext2D): void {
    this.draw(ctx);
  }

  merge(collectibles: this[], game: Game): void {
    const primaryCollectible = collectibles.at(0);

    if (!primaryCollectible) return;

    const totalXpValue = collectibles.reduce(
      (prev, acc) => prev + acc.value,
      0
    );

    collectibles.forEach((collectible) => (collectible.toDelete = true));

    const mergedExperienceOrb = new ExperienceOrb(
      primaryCollectible,
      totalXpValue
    );

    mergedExperienceOrb.radius =
      primaryCollectible.radius * (1 + 1 / this.countToMerge);

    game.scene.addCollectible(mergedExperienceOrb);
  }
}
