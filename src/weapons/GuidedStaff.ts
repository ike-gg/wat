import type { RelativePostion } from "../classes/Coordinate";
import type { Entity } from "../entities/Entity";
import type { Game } from "../game";
import { Projectile } from "../projectiles/Projectile";
import { Weapon } from "./Weapon";

const missleSprite = new Image();
missleSprite.src = "/missle.png";

export class GuidedMissle extends Weapon {
  constructor(owner: Entity) {
    super(owner);
    this.isSingleProjectile = true;
  }

  fire(game: Game, nearestEnemy?: RelativePostion<Entity>): void {
    const projectile = new Projectile(this.owner);
    projectile.target = game.player.cursor;
    projectile.sprite = missleSprite;
    projectile.damage = 100;
    projectile.speed = 5;
    projectile.height = 64;
    projectile.width = 32;
    projectile.distance = Infinity;
    projectile.time = 20000;
    projectile.color = "#ff00ffff";
    projectile.shape = "circle";

    game.scene.addProjectile(projectile);

    this.recentProjectile = projectile;
  }
}
