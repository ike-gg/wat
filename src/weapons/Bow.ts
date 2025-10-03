import type { RelativePostion } from "../classes/Coordinate";
import type { Entity } from "../entities/Entity";
import { Player } from "../entities/Player";
import type { Game } from "../game";
import { Projectile } from "../projectiles/Projectile";
import { Weapon } from "./Weapon";

const arrow = new Image();
arrow.src = "/arrow.png";

export class Bow extends Weapon {
  constructor(owner: Entity) {
    super(owner);
  }

  fire(game: Game, nearestEnemy?: RelativePostion<Entity>): void {
    const count: number = 6;
    const spread = Math.PI / 3;
    const base =
      this.owner instanceof Player
        ? Math.atan2(this.owner.mousedy, this.owner.mousedx)
        : Math.atan2(this.owner.dy, this.owner.dx);

    const dirs: { dx: number; dy: number }[] = [];

    for (let i = 0; i < count; i++) {
      const t = count === 1 ? 0.5 : i / (count - 1);
      const angle = base + (t - 0.5) * spread;
      dirs.push({ dx: Math.cos(angle), dy: Math.sin(angle) });
    }

    const projectiles = dirs.map((dir) => {
      const projectile = new Projectile(this.owner);
      projectile.damage = 20;
      projectile.speed = 5;
      projectile.dx = dir.dx;
      projectile.dy = dir.dy;
      projectile.height = 64;
      projectile.width = 12;
      projectile.distance = 300;
      projectile.sprite = arrow;
      projectile.time = 20000;
      projectile.maxTargets = Infinity;
      return projectile;
    });

    game.scene.addProjectile(...projectiles);
  }
}
