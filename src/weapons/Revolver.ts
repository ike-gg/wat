import type { RelativePostion } from "../classes/Coordinate";
import type { Entity } from "../entities/Entity";
import type { Game } from "../game";
import { Projectile } from "../projectiles/Projectile";
import { Weapon } from "./Weapon";

export class Revolver extends Weapon {
  constructor(owner: Entity) {
    super(owner);
    this.attackSpeed = 2.5;
  }

  fire(game: Game, nearestEnemy?: RelativePostion<Entity>): void {
    if (!nearestEnemy) return;

    const projectile = new Projectile(this.owner);

    projectile.dx = nearestEnemy.dx;
    projectile.dy = nearestEnemy.dy;
    projectile.damage = 50;
    projectile.speed = 16;
    projectile.height = 24;
    projectile.width = 4;
    projectile.distance = 1500;
    projectile.time = 10000;
    projectile.color = "#00000097";
    projectile.shape = "rect";
    projectile.maxTargets = Infinity;

    game.scene.addProjectile(projectile);

    projectile.onHit = (target) => {
      const entities = [...game.scene.entities];
      const nearestEntity = entities
        .filter((entity) => entity !== target)
        .filter((entity) => entity.faction === target.faction)
        .filter((entity) => !projectile.hitTargets.has(entity))
        .map((entity) => target.getRelativePosition(entity))
        .sort((a, b) => a.distance - b.distance)
        .at(0);

      if (!nearestEntity) return;

      // projectile.target = nearestEntity.target as Entity;

      projectile.dx = nearestEntity.dx;
      projectile.dy = nearestEntity.dy;
    };
  }
}
