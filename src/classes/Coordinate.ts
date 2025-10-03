export interface RelativePostion<T extends Coordinate> {
  entity: T;
  dx: number;
  dy: number;
  distance: number;
  pointBetween: Coordinate;
}

export class Coordinate {
  x: number;
  y: number;

  constructor(x: number, y: number) {
    this.x = x;
    this.y = y;
  }

  getRelativePosition<T extends Coordinate>(entity: T): RelativePostion<T> {
    let dx = entity.x - this.x;
    let dy = entity.y - this.y;

    const distance = Math.hypot(dx, dy);

    dx /= distance;
    dy /= distance;

    const pointBetween = new Coordinate(
      this.x + (distance / 2) * dx,
      this.y + (distance / 2) * dy
    );

    return { entity, dx, dy, distance, pointBetween };
  }
}
