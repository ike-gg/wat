import type { RelativePostion } from "../classes/Coordinate";
import type { Entity } from "../entities/Entity";
import type { Game } from "../game";
import { Projectile } from "../projectiles/Projectile";
import { Weapon } from "./Weapon";

export class Whip extends Weapon {
  constructor(owner: Entity) {
    super(owner);
    this.isPersistent = true;
  }

  fire(game: Game, nearestEnemy?: RelativePostion<Entity>): void {
    const projectile = new Projectile(this.owner);

    const { dx, dy } = game.player;

    if (dx === 0 && dy === 0) return;

    const size = 500;

    projectile.damage = 1;
    projectile.time = 0;
    projectile.dx = 0;
    projectile.dy = 0;
    projectile.x = game.player.x + dx * size;
    projectile.y = game.player.y + dy * size;
    projectile.kind = "stationary";
    projectile.width = size;
    projectile.color = "#69f3ff65";

    game.scene.addProjectile(projectile);
  }
}
