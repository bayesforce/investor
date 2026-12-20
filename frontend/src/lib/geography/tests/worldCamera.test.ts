import test from 'node:test';
import assert from 'node:assert/strict';
import { canWrapWorld, worldCamera } from '../worldCamera.ts';

test('overview never repeats a world that is narrower than the viewport', () => {
  assert.equal(canWrapWorld(1683, 760, 0.4), false);
  assert.equal(canWrapWorld(1920, 1080, 1), false);
  assert.equal(canWrapWorld(1366, 768, Math.log2(1366 / 512)), false);
});

test('regional navigation can cross the dateline without showing duplicate worlds', () => {
  assert.equal(canWrapWorld(1683, 760, 6.4), true);
  assert.equal(canWrapWorld(390, 760, 2), true);
  for (const width of [390, 1366, 1920]) {
    for (const zoom of [0, 1, 2, 4, 8]) {
      if (canWrapWorld(width, 768, zoom)) assert.ok(512 * 2 ** zoom > width);
    }
  }
});

test('a rotated flat viewport uses its longitude footprint when deciding wrapping', () => {
  assert.equal(canWrapWorld(390, 844, 0.5, 0), true);
  assert.equal(canWrapWorld(390, 844, 0.5, 90), false);
});

test('a transient narrow workspace cannot set an invalid minimum zoom', () => {
  const container = { clientWidth: 1, clientHeight: 1 };
  let zoom = -1.5;
  let minimum = -1.5;
  let fitZoom = -8;
  let copies = false;
  const map = {
    getContainer: () => container,
    getZoom: () => zoom,
    getMinZoom: () => minimum,
    getMaxZoom: () => 12,
    getBearing: () => 0,
    getCenter: () => ({ lng: 0, lat: 0 }),
    getRenderWorldCopies: () => copies,
    setRenderWorldCopies: (value: boolean) => {
      copies = value;
    },
    resize() {},
    on() {},
    off() {},
    cameraForBounds: () => ({ zoom: fitZoom }),
    setMinZoom(value: number) {
      assert.ok(value >= -2 && value <= 12);
      minimum = value;
    },
    jumpTo(camera: { zoom: number }) {
      zoom = camera.zoom;
    }
  };
  const world = worldCamera(map as unknown as Parameters<typeof worldCamera>[0]);
  assert.equal(minimum, -2);
  container.clientWidth = 1400;
  container.clientHeight = 800;
  fitZoom = 1.5;
  world.resize();
  assert.equal(minimum, 1.5);
  assert.equal(zoom, 1.5);
  world.destroy();
});
