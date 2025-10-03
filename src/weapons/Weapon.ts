import type { RelativePostion } from "../classes/Coordinate";
import type { Entity } from "../entities/Entity";
import type { Game } from "../game";
import type { Projectile } from "../projectiles/Projectile";

export abstract class Weapon {
  level: number = 1;
  owner: Entity;

  attackSpeed = 1;
  attackSpeedCd = 0;
  isPersistent = false;

  isSingleProjectile = false;
  recentProjectile: Projectile | null = null;

  constructor(owner: Entity) {
    this.owner = owner;
  }

  performAttack(game: Game, nearestEnemy?: RelativePostion<Entity>) {
    const canAttack = this.isAttackAvailable(game);
    canAttack && this.fire(game, nearestEnemy);
  }

  isAttackAvailable(game: Game): boolean {
    if (this.recentProjectile?.toDelete) {
      this.recentProjectile = null;
      this.attackSpeedCd = 0;
    }
    if (this.isSingleProjectile && this.recentProjectile !== null) return false;
    if (this.isPersistent) return true;
    if (this.attackSpeedCd <= 0) {
      this.attackSpeedCd = Math.ceil(Math.max(1, game.fps / this.attackSpeed));
      return true;
    } else {
      this.attackSpeedCd -= 1;
      return false;
    }
  }

  abstract fire(game: Game, nearestEnemy?: RelativePostion<Entity>): void;

  onHit?(target: Entity): void;
}
