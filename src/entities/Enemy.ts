import { ExperienceOrb } from "../collectible/ExperienceOrb";
import { HealthOrb } from "../collectible/HealthOrb";
import { Nuke } from "../collectible/Nuke";
import type { Game } from "../game";
import { Entity } from "./Entity";
import { Player } from "./Player";

const enemySprite = new Image();
enemySprite.src = "/enemy.png";

export class Enemy extends Entity {
  constructor(public x: number, public y: number, public radius: number) {
    super(x, y, radius);
    this.color = "black";
    this.name = "czarnuch";
    this.faction = "enemy";
    this.sprite = enemySprite;
  }

  onDeath(game: Game): void {
    const xpValue = Math.round(Math.random() * 4);
    if (xpValue > 0) {
      // const experienceOrb = new ExperienceOrb(this, xpValue);
      const experienceOrb = new ExperienceOrb(this, 1);
      game.scene.addCollectible(experienceOrb);
    }

    const dropHealthOrb = Math.random() > 0.95;

    if (dropHealthOrb) {
      const healthOrb = new HealthOrb(this, 20);
      game.scene.addCollectible(healthOrb);
    }

    const dropNuke = Math.random() > 0.98;

    if (dropNuke) {
      const nuke = new Nuke(this);
      game.scene.addCollectible(nuke);
    }
  }

  moveToward(target: Entity, entities: Entity[]) {
    if (target.isDead) {
      this.movementSpeed = 0;
      return;
    }

    this.dx = target.x - this.x;
    this.dy = target.y - this.y;

    if (this.dx || this.dy) {
      const len = Math.hypot(this.dx, this.dy);
      this.dx = this.dx / len;
      this.dy = this.dy / len;
    }

    this.move(false, entities);
  }

  tick(game: Game, ctx: CanvasRenderingContext2D): void {
    this.moveToward(game.player, [...game.scene.entities]);
    this.draw(ctx);
    this.drawName(ctx);
    this.drawHpBar(ctx);

    const nearestPlayer = [...game.scene.entities]
      .filter((ent) => ent instanceof Player)
      .map((entity) => this.getRelativePosition(entity))
      .sort((a, b) => a.distance - b.distance)
      .at(0);

    this.move(false, [...game.scene.entities]);
    this.draw(ctx);
    this.drawHpBar(ctx);
    this.drawName(ctx);

    this.weapons.forEach((weapon) => weapon.performAttack(game, nearestPlayer));
  }
}
