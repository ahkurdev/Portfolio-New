import {
  MathUtils,
  PlaneGeometry,
  Vector3,
  type CatmullRomCurve3,
  type Matrix4,
} from "three";

// Local measurements of the top crossbar in card.glb, before the badge scale.
const barY = 1.223;
const foldRadius = 0.024;
const halfWidth = 0.036;
const foldSteps = 10;
const segments = 32;

export class StrapGeometry extends PlaneGeometry {
  private midpoint = new Vector3();
  private previous = new Vector3();
  private across = new Vector3();
  private clipAxis = new Vector3();

  constructor() {
    super(1, 1, 1, foldSteps + segments);
    const uv = this.getAttribute("uv");
    for (let i = 0; i <= foldSteps + segments; i++) {
      // The print runs along the ribbon. Leave the short fold clear of logos.
      const u = (i - foldSteps) * (i < foldSteps ? 0.005 : 3 / segments);
      uv.setXY(2 * i, u, 0);
      uv.setXY(2 * i + 1, u, 1);
    }
  }

  private edgePair(i: number, axis: Vector3, radius: number) {
    const positions = this.getAttribute("position");
    const { x, y, z } = this.midpoint;
    positions.setXYZ(
      2 * i,
      x - axis.x * radius,
      y - axis.y * radius,
      z - axis.z * radius,
    );
    positions.setXYZ(
      2 * i + 1,
      x + axis.x * radius,
      y + axis.y * radius,
      z + axis.z * radius,
    );
  }

  update(model: Matrix4, curve: CatmullRomCurve3) {
    const width = halfWidth * model.getMaxScaleOnAxis();
    this.clipAxis.set(1, 0, 0).transformDirection(model);
    // Wrap from the back of the bar to the front in the rendered clip's frame.
    for (let i = 0; i <= foldSteps; i++) {
      const angle = (Math.PI * i) / foldSteps;
      this.midpoint
        .set(
          0,
          barY - foldRadius * Math.sin(angle),
          -foldRadius * Math.cos(angle),
        )
        .applyMatrix4(model);
      this.edgePair(i, this.clipAxis, width);
    }

    curve.points[0].copy(this.midpoint);
    curve.points[1].y = Math.max(curve.points[1].y, this.midpoint.y + 0.28);
    for (let i = 1; i <= segments; i++) {
      const t = i / segments;
      this.previous.copy(this.midpoint);
      curve.getPoint(t, this.midpoint);
      // Follow the clasp's tilt first, then untwist toward the hanging strap.
      this.across
        .set(
          this.midpoint.y - this.previous.y,
          this.previous.x - this.midpoint.x,
          0,
        )
        .normalize()
        .lerp(this.clipAxis, 1 - MathUtils.smoothstep(t, 0, 0.15))
        .normalize();
      this.edgePair(foldSteps + i, this.across, width);
    }
    this.getAttribute("position").needsUpdate = true;
    this.computeVertexNormals();
  }
}
