import type { RelativePostion } from "../classes/Coordinate";
import type { Entity } from "../entities/Entity";
import type { Game } from "../game";
import { Projectile } from "../projectiles/Projectile";
import { Weapon } from "./Weapon";

const burningGroundSprite = new Image();
burningGroundSprite.src = "/burningground.png";

export class FireTrail extends Weapon {
  constructor(owner: Entity) {
    super(owner);
    this.attackSpeed = 1;
  }

  fire(game: Game, nearestEnemy?: RelativePostion<Entity>): void {
    const projectile = new Projectile(this.owner);

    projectile.opacity = 0.5;
    projectile.sprite = burningGroundSprite;
    projectile.damage = 1;
    projectile.speed = 0;
    projectile.dx = 0;
    projectile.dy = 0;
    projectile.width = 150;
    projectile.time = 1000;
    projectile.maxTargets = Infinity;
    projectile.color = "red";
    projectile.kind = "stationary";
    projectile.color = "#ff27271f";

    game.scene.addProjectile(projectile);
  }
}
