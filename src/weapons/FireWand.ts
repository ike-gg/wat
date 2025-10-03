import type { RelativePostion } from "../classes/Coordinate";
import type { Entity } from "../entities/Entity";
import type { Game } from "../game";
import { Projectile } from "../projectiles/Projectile";
import { Weapon } from "./Weapon";

const fireballSprite = new Image();
fireballSprite.src = "/fireball.png";

const burningGroundSprite = new Image();
burningGroundSprite.src = "/burningground.png";

export class FireWand extends Weapon {
  fire(game: Game, nearestEnemy?: RelativePostion<Entity>): void {
    if (!nearestEnemy) return;

    const projectile = new Projectile(this.owner);

    projectile.dx = nearestEnemy.dx;
    projectile.dy = nearestEnemy.dy;
    projectile.damage = 250;
    projectile.speed = 4;
    projectile.height = 64;
    projectile.width = 20;
    projectile.distance = 1500;
    projectile.time = 10000;
    projectile.color = "#dc3e13ff";
    projectile.shape = "circle";
    projectile.maxTargets = 1;
    projectile.sprite = fireballSprite;

    game.scene.addProjectile(projectile);

    projectile.onHit = (target: Entity) => {
      const hitGroundProjectile = new Projectile(this.owner);

      hitGroundProjectile.sprite = burningGroundSprite;
      hitGroundProjectile.damage = 25;
      hitGroundProjectile.x = target.x;
      hitGroundProjectile.y = target.y;
      hitGroundProjectile.time = 250;
      hitGroundProjectile.dx = 0;
      hitGroundProjectile.dy = 0;
      hitGroundProjectile.kind = "stationary";
      hitGroundProjectile.height = 15;
      hitGroundProjectile.width = 50;
      hitGroundProjectile.color = "#ff0000ff";
      hitGroundProjectile.maxTargets = Infinity;
      hitGroundProjectile.distance = Infinity;

      game.scene.addProjectile(hitGroundProjectile);
    };
  }
}
