import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const inventory = JSON.parse(readFileSync(new URL('../catalog/photo-label-inventory.json', import.meta.url), 'utf8'));

test('photo inventory contains 114 observations across four uploaded photos', () => {
  assert.equal(inventory.observedLabelCount, 114);
  assert.equal(inventory.photographs.length, 4);
  assert.deepEqual(inventory.photographs.map(p => p.observedCount), [28, 28, 29, 29]);
  assert.deepEqual(inventory.photographRoles.map(p => p.role), ['tile_group_28_face_1', 'tile_group_28_face_2', 'tile_group_29_face_1', 'tile_group_29_face_2']);
  assert.equal(inventory.observedCounts.totalPhysicalTiles, 57);
  assert.equal(inventory.observedCounts.totalFaces, 114);
  assert.equal(inventory.photographs.reduce((n, p) => n + p.labels.length, 0), 114);
});

test('every observation has a unique stable ID and a visible label', () => {
  const entries = inventory.photographs.flatMap(p => p.labels);
  const ids = entries.map(x => x.observationId);
  assert.equal(new Set(ids).size, ids.length);
  for (const entry of entries) {
    assert.equal(typeof entry.label, 'string');
    assert.ok(entry.label.trim().length > 0);
    assert.match(entry.physicalTileId, /^G(?:28|29)-\d{2}$/);
    assert.ok(entry.face === 0 || entry.face === 1);
    assert.equal(entry.edges, null);
  }
});

test('unverified observations cannot masquerade as a playable tile catalog', () => {
  assert.equal(inventory.pairingStatus, 'paired_by_user_confirmed_photo_position');
  assert.equal(inventory.edgeGeometryStatus, 'not_digitized');
  assert.equal(inventory.status, 'photo-transcription-draft');
});
