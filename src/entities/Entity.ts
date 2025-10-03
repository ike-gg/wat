import { Coordinate } from "../classes/Coordinate";
import type { Collectible } from "../collectible/Collectible";
import type { Game } from "../game";
import type { Projectile } from "../projectiles/Projectile";
import type { Weapon } from "../weapons/Weapon";

const img = new Image();
img.src = "/duh.png";

export abstract class Entity extends Coordinate {
  faction: "player" | "enemy" | "neutral" = "neutral";

  private maxHp = 100;
  private hp = this.maxHp;

  experience = 0;

  get level() {
    return this.getLevelData().level;
  }

  movementSpeed = 1;
  attackSpeed = 1;
  weapons = new Set<Weapon>();

  pickupRange: number;

  private scale: number;

  dx = 0;
  dy = 0;

  lastdx = 0;
  lastdy = 0;

  color = "#000000";
  name = "Entity";
  sprite: HTMLImageElement | null = null;

  get isDead() {
    return this.hp === 0;
  }

  getLevelData() {
    // current level system is linear
    // TODO: subjcet to change

    const experiencePerLevel = 10;

    const currentLevel = Math.floor(this.experience / experiencePerLevel) + 1;
    const experienceToNextLevel =
      experiencePerLevel - (this.experience % experiencePerLevel);

    const totalExperienceToNextLevel = experiencePerLevel;

    const nextLevelProgress =
      (this.experience % experiencePerLevel) / experiencePerLevel;

    return {
      level: currentLevel,
      experienceToNextLevel,
      totalExperienceToNextLevel,
      nextLevelProgress,
    };
  }

  addExperience(value: number) {
    this.experience += value;
  }

  applyHeal(value: number) {
    if (value <= 0) return;
    const newHp = Math.min(this.maxHp, this.hp + value);
    this.hp = newHp;
  }

  applyDamage(value: number) {
    if (value <= 0) return;
    const newHp = Math.max(this.hp - value, 0);
    this.hp = newHp;
  }

  kill() {
    this.hp = 0;
  }

  adjustHealth(value: number) {
    const newHpValue = this.hp + value;
    if (newHpValue <= 0) {
      this.hp = 0;
    } else {
      this.hp = newHpValue;
    }
  }

  setMaxHp(value: number) {
    this.maxHp = value;
    if (this.hp > this.maxHp) {
      this.hp = value;
    }
  }

  constructor(public x: number, public y: number, public radius: number) {
    super(x, y);
    this.scale = radius / 20;
    this.pickupRange = radius * 2.25;
  }

  abstract tick(game: Game, ctx: CanvasRenderingContext2D): void;

  abstract onDeath(game: Game): void;

  projectileCheck(projectile: Projectile) {
    if (projectile.hitTargets.has(this)) return;
    if (this.faction === "neutral") return;

    if (projectile.source.faction === this.faction) return;

    const { distance } = this.getRelativePosition(projectile);
    if (
      projectile.kind === "moving" &&
      distance >= this.radius + projectile.height / 2 &&
      distance >= this.radius + projectile.width / 2
    )
      return;

    if (
      projectile.kind === "stationary" &&
      distance >= this.radius + projectile.width
    ) {
      return;
    }

    this.adjustHealth(-projectile.damage);
    projectile.hitTargets.add(this);
    projectile.onHit && projectile.onHit(this);
  }

  collectibleCheck(collectible: Collectible, game: Game) {
    collectible.performPickup(this, game);
  }

  hasCollision(newX: number, newY: number, entities: Entity[]) {
    const checks = entities.map((entity) => {
      if (entity.faction === "neutral") return false;
      if (entity === this) return false;
      let dx = entity.x - newX;
      let dy = entity.y - newY;

      const len = Math.hypot(dx, dy);

      return len > entity.radius + this.radius ? false : true;
    });

    return checks.includes(true);
  }

  move(sprint?: boolean, entities?: Entity[]) {
    const movementValue = sprint ? 2 : 1;

    let newX = this.x + this.dx * this.movementSpeed * movementValue;
    let newY = this.y + this.dy * this.movementSpeed * movementValue;

    const isColliding = entities && this.hasCollision(newX, newY, entities);

    if (isColliding) return;

    this.x = newX;
    this.y = newY;

    this.lastdx = this.dx;
    this.lastdy = this.dy;
  }

  drawXp(ctx: CanvasRenderingContext2D) {
    ctx.font = `18px Comic Sans MS`;
    ctx.textAlign = "center";
    ctx.fillText(
      `lv: ${this.level} xp: ${this.experience}`,
      this.x,
      this.y - this.pickupRange - 18
    );
  }

  drawPickupRange(ctx: CanvasRenderingContext2D) {
    ctx.fillStyle = "#38a87654";
    ctx.strokeStyle = "#38a8764b";
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.pickupRange, 0, Math.PI * 2);
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.font = `12px Comic Sans MS`;
    ctx.textAlign = "center";
    ctx.fillText("pickup range", this.x, this.y + this.pickupRange + 12);
  }

  drawHpBar(ctx: CanvasRenderingContext2D) {
    const width = 60 * this.scale;
    const height = 6 * this.scale;
    const topPadding = this.radius * 1.3;
    const healthBarWidth = (this.hp / this.maxHp) * width;

    ctx.fillStyle = "#5c5c5cff";
    ctx.fillRect(this.x - width / 2, this.y + topPadding, width, height);

    ctx.fillStyle = "red";
    ctx.fillRect(
      this.x - width / 2,
      this.y + topPadding,
      healthBarWidth,
      height
    );
  }

  drawName(ctx: CanvasRenderingContext2D) {
    const fontSize = Math.max(Math.ceil(12 * ((this.radius / 15) * 0.75)), 14);
    ctx.font = `${fontSize}px Comic Sans MS`;
    ctx.fillStyle = "gray";
    ctx.textAlign = "center";
    ctx.fillText(this.name, this.x, this.y - this.radius * 1.25);
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.beginPath();
    ctx.moveTo(this.x, this.y);
    ctx.lineTo(
      this.x + this.dx * (2 * this.radius),
      this.y + this.dy * (2 * this.radius)
    );
    ctx.strokeStyle = "#00000040";
    ctx.lineWidth = 4;
    ctx.stroke();

    if (this.sprite) {
      const additionalScaling = this.radius * 2;
      const offset = additionalScaling / 2;
      ctx.drawImage(
        this.sprite,
        this.x - offset,
        this.y - offset,
        additionalScaling,
        additionalScaling
      );
    } else {
      ctx.fillStyle = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}
