import { Cursor } from "./entities/Cursor";
import { Enemy } from "./entities/Enemy";
import { Player } from "./entities/Player";
import { Scene } from "./scene";
import { Aura } from "./weapons/Aura";
import { Bow } from "./weapons/Bow";
import { FireTrail } from "./weapons/FireTrail";
import { FireWand } from "./weapons/FireWand";
import { GuidedMissle } from "./weapons/GuidedStaff";
import { SkullStaff } from "./weapons/SkullStaff";
import { Revolver } from "./weapons/Revolver";
import { ExperienceOrb } from "./collectible/ExperienceOrb";
import { Nuke } from "./collectible/Nuke";
import { Whip } from "./weapons/Whip";

export class Game {
  scene: Scene;
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  player: Player;
  fps = 60;

  intervalRef: number | null = null;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d")!;
    this.scene = new Scene(this.ctx, this);
    this.player = new Player(this);

    const updateSize = () => {
      document.body.style.overflow = "hidden";
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    updateSize();

    window.addEventListener("resize", updateSize);

    const cursor = new Cursor(this.player);
    this.player.cursor = cursor;
    this.scene.addEntity(cursor);

    // this.player.weapons.add(new Bow(this.player));
    // this.player.weapons.add(new GuidedMissle(this.player));
    // this.player.weapons.add(new FireTrail(this.player));
    // this.player.weapons.add(new SkullStaff(this.player));
    // this.player.weapons.add(new Aura(this.player));
    // this.player.weapons.add(new FireWand(this.player));
    this.player.weapons.add(new Revolver(this.player));
    // this.player.weapons.add(new Whip(this.player));

    this.player.movementSpeed = 2;
    this.player.setMaxHp(100000);
    this.player.applyHeal(Infinity);

    this.scene.addEntity(this.player);

    const dummy = new Enemy(200, 500, 30);
    dummy.movementSpeed = 0;

    // this.scene.addEntity(dummy);

    // setInterval(() => {
    //   const xpOrb = new ExperienceOrb(dummy, 1);
    //   this.scene.addCollectible(xpOrb);
    // }, 1000);

    setInterval(() => {
      const { x, y } = this.scene.getRandomCordsOffscreen();
      const scale = Math.random() * 5 + -5;
      const enemy = new Enemy(x, y, 30 + scale);
      enemy.setMaxHp(20);
      const aura = new Aura(enemy);
      enemy.weapons.add(aura);
      this.scene.addEntity(enemy);
    }, 100);

    // this.scene.addEntity(new Enemy(100, 300, 20));
    // this.scene.addEntity(new Enemy(200, 320, 20));
    // this.scene.addEntity(new Enemy(300, 340, 20));
    // this.scene.addEntity(new Enemy(400, 160, 20));
    // this.scene.addEntity(new Enemy(500, 180, 20));
    // this.scene.addEntity(new Enemy(600, 200, 20));

    this.resume();
  }

  resume() {
    this.intervalRef = setInterval(
      () => this.scene.renderTick(),
      1000 / this.fps
    );
  }

  pause() {
    console.log("pausing");
    if (this.intervalRef) clearInterval(this.intervalRef);
  }
}
