import assert from "node:assert/strict";
import { test } from "node:test";
import { CatmullRomCurve3, Matrix4, Vector3 } from "three";
import { StrapGeometry } from "../components/strap-geometry.ts";

test("the ribbon stays full width and wraps the clip as the badge swings", () => {
  const strap = new StrapGeometry();
  const curve = new CatmullRomCurve3([
    new Vector3(),
    new Vector3(0, 2.4, 0),
    new Vector3(0, 3.4, 0),
    new Vector3(0, 4.4, 0),
  ]);
  for (const swing of [0, 1, -1, 0.5]) {
    const model = new Matrix4()
      .makeRotationY(swing * 0.43)
      .multiply(new Matrix4().makeRotationZ(swing * 0.25))
      .scale(new Vector3(2.25, 2.25, 2.25))
      .setPosition(swing * 0.75, -1.25, -0.05);
    strap.update(model, curve);
    const points = strap.getAttribute("position");
    const local = model.clone().invert();
    const vertex = (i: number) =>
      new Vector3().fromBufferAttribute(points, i).applyMatrix4(local);
    let lowest = Infinity;
    for (let i = 0; i < points.count; i += 2) {
      const left = vertex(i);
      const right = vertex(i + 1);
      const width = left.distanceTo(right);
      assert.ok(Math.abs(width - 0.072) < 1e-5);
      lowest = Math.min(lowest, left.y, right.y);
    }
    // The crossbar runs through the fold. Leave the opening beneath it clear.
    const bar = new Vector3(0, 1.223, 0);
    const back = vertex(0).lerp(vertex(1), 0.5);
    const front = curve.points[0].clone().applyMatrix4(local);
    assert.ok(back.z < 0 && front.z > 0);
    assert.ok(back.lerp(front, 0.5).distanceTo(bar) < 1e-5);
    assert.ok(lowest > 1.19 && lowest < 1.21);
  }
  strap.dispose();
});
