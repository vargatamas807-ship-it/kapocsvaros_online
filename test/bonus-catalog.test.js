import test from 'node:test';
import assert from 'node:assert/strict';
import { BONUS_TILES, BONUS_TILE_COUNT } from '../src/game/bonus-catalog.js';

test('six physical bonus tiles are catalogued with both photographed faces',()=>{
  assert.equal(BONUS_TILE_COUNT,6);
  assert.equal(new Set(BONUS_TILES.map(t=>t.id)).size,6);
  assert.ok(BONUS_TILES.every(t=>t.faces.length===2&&t.faces.every(x=>typeof x==='string'&&x.length>0)));
  assert.deepEqual(BONUS_TILES.map(t=>t.faces),[
    ['Marhafarm','Erdő'],['Repülőtér','Űrkikötő'],['Kikötő','Szabadstrand'],
    ['Szomszédos ország','Autópálya'],['Hegyvidék','Aktív vulkán'],['Szántóföld','Atomerőmű']
  ]);
  assert.ok(BONUS_TILES.every(tile=>tile.edgeTreesByFace?.length===2&&tile.edgeTreesByFace.every(edge=>['north','east','south','west'].every(side=>edge[side]===true))));
});
