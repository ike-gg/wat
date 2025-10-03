import type { RelativePostion } from "../classes/Coordinate";
import type { Entity } from "../entities/Entity";
import type { Game } from "../game";
import { Projectile } from "../projectiles/Projectile";
import { Weapon } from "./Weapon";

const skullSprite = new Image();
skullSprite.src = "/skull.png";

export class SkullStaff extends Weapon {
  constructor(owner: Entity) {
    super(owner);
    this.attackSpeed = 1;
  }

  fire(game: Game, nearestEnemy?: RelativePostion<Entity>): void {
    if (!nearestEnemy) return;

    const projectile = new Projectile(this.owner);
    projectile.target = nearestEnemy.entity;
    projectile.damage = 0.25;
    projectile.speed = 2.25;
    projectile.height = 42;
    projectile.width = 24;
    projectile.distance = Infinity;
    projectile.time = 20000;
    projectile.color = "#7b7b7bff";
    projectile.sprite = skullSprite;

    game.scene.addProjectile(projectile);
  }
}
