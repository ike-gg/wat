import { Collectible } from "./collectible/Collectible";
import type { Entity } from "./entities/Entity";
import { Player } from "./entities/Player";
import type { Game } from "./game";
import { Projectile } from "./projectiles/Projectile";

const backgroundSprite = new Image();
backgroundSprite.src = "/background.png";

export class Scene {
  ctx: CanvasRenderingContext2D;
  entities: Set<Entity>;
  projectiles: Set<Projectile>;
  collectibles: Set<Collectible>;
  game: Game;

  addEntity(...entities: Entity[]) {
    entities.forEach((e) => this.entities.add(e));
  }

  addProjectile(...projectiles: Projectile[]) {
    projectiles.forEach((p) => this.projectiles.add(p));
  }

  addCollectible(...collectibles: Collectible[]) {
    collectibles.forEach((c) => this.collectibles.add(c));
  }

  getRandomCordsOffscreen(): { x: number; y: number } {
    const padding = 50;
    const { width, height } = this.game.canvas;
    const axis = Math.random() > 0.5 ? "vertical" : "horizontal";

    if (axis === "horizontal") {
      const x = Math.random() > 0.5 ? 0 - padding : width + padding;
      const y = Math.random() * height;
      return { x, y };
    } else {
      const x = Math.random() * width;
      const y = Math.random() > 0.5 ? 0 - padding : height + padding;
      return { x, y };
    }
  }

  private drawBackground(ctx: CanvasRenderingContext2D) {
    const pattern = ctx.createPattern(backgroundSprite, "repeat");
    ctx.fillStyle = pattern!;
    ctx.fillRect(0, 0, this.game.canvas.width, this.game.canvas.height);
  }

  renderTick() {
    console.clear();

    this.ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    this.drawBackground(this.ctx);

    let player: Player[] = [];

    this.collectibles.forEach((collectible) => {
      if (collectible.toDelete) {
        this.collectibles.delete(collectible);
      }

      collectible.tick(this.game, this.ctx);
    });

    const mergableCollectibles = [...this.collectibles].filter(
      (collectible) => collectible.mergable
    );

    mergableCollectibles.forEach((collectible) => {
      collectible.performMerge(mergableCollectibles, this.game);
    });

    this.projectiles.forEach((projectile) => {
      projectile.tick(this.game, this.ctx);

      this.entities.forEach((entity) => {
        entity.projectileCheck(projectile);
      });

      if (projectile.hitTargets.size >= projectile.maxTargets) {
        this.projectiles.delete(projectile);
      }

      if (projectile.toDelete) {
        this.projectiles.delete(projectile);
      }
    });

    this.entities.forEach((entity) => {
      if (entity instanceof Player) {
        player.push(entity);
      } else {
        entity.tick(this.game, this.ctx);
        if (entity.isDead) {
          entity.onDeath(this.game);
          this.entities.delete(entity);
        }
      }
    });

    player.forEach((player) => {
      player.tick(this.game, this.ctx);

      this.collectibles.forEach((collectible) => {
        player.collectibleCheck(collectible, this.game);
      });

      if (player.isDead) {
        player.onDeath(this.game);
        this.entities.delete(player);
      }
    });
  }

  constructor(ctx: CanvasRenderingContext2D, game: Game) {
    this.ctx = ctx;
    this.game = game;
    this.entities = new Set<Entity>();
    this.projectiles = new Set<Projectile>();
    this.collectibles = new Set<Collectible>();
  }
}
