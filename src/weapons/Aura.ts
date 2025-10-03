import type { RelativePostion } from "../classes/Coordinate";
import type { Entity } from "../entities/Entity";
import type { Game } from "../game";
import { Projectile } from "../projectiles/Projectile";
import { Weapon } from "./Weapon";

const areaSprite = new Image();
areaSprite.src = "/area.png";

export class Aura extends Weapon {
  constructor(owner: Entity) {
    super(owner);
    this.isPersistent = true;
  }

  fire(game: Game, nearestEnemy?: RelativePostion<Entity>): void {
    const projectile = new Projectile(this.owner);

    projectile.sprite = areaSprite;
    projectile.damage = 0.2;
    projectile.time = 0;
    projectile.dx = 0;
    projectile.dy = 1;
    projectile.kind = "stationary";
    projectile.width = 120 * (this.owner.radius / 20);
    projectile.color = "#69f3ff65";

    game.scene.addProjectile(projectile);
  }
}
