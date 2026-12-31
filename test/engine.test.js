import test from 'node:test';
import assert from 'node:assert/strict';
import {scoreTreeEdges} from '../src/game/tree-scoring.js';
import {createGame,drawRound,legalCells,legalTileCells,putCone,mayorChoose,guess,reveal,nextRound,placeUnmatchedTile,aiMayor,aiGuess,aiPlacement,legalBonusCells,placeBonusTile} from '../src/game/engine.js';
import {PHYSICAL_TILES,CITY_HALL_EDGE_TREES} from '../src/game/tile-catalog.js';
import {BONUS_TILES} from '../src/game/bonus-catalog.js';
function setup(){let g=createGame([{id:'a',name:'A'},{id:'b',name:'B'}]);for(const [i,p] of legalCells(g.board).slice(0,3).entries())g=putCone(g,g.players[g.deputy].id,i,p.x,p.y);return drawRound(g);}
function finishRound(g,allCorrect=true){if(!g.cones.length){for(const [i,p] of legalCells(g.board).slice(0,g.bonus?4:3).entries())g=putCone(g,g.players[g.deputy].id,i,p.x,p.y);g=drawRound(g);}const mayor=g.players[g.mayor].id,other=g.players.find(p=>p.id!==mayor).id;g=mayorChoose(g,mayor,g.cones.map((c,i)=>({slot:c.slot,tileId:g.drawn[i].id})));const pairs=g.cones.map((c,i)=>({slot:c.slot,tileId:g.drawn[allCorrect?i:(i+1)%g.drawn.length].id}));g=guess(g,other,pairs);g=reveal(g);if(g.phase==='bonus-placement'){const p=legalBonusCells(g.board)[0];g=placeBonusTile(g,mayor,p.x,p.y,0);}return g;}
test('six-round flow and final score only after round six',()=>{let g=setup();for(let i=0;i<6;i++){g=finishRound(g,true);assert.equal(g.score,0);assert.equal(g.finalScoreCalculated,false);if(i<5)g=nextRound(g);}assert.equal(g.bonusTiles.length,6);assert.equal(g.bonusDeck.length,0);g=nextRound(g);assert.equal(g.phase,'finished');assert.equal(g.finalScoreCalculated,true);assert.equal(g.score,scoreTreeEdges(g.board).score);assert.equal(g.exactScore,g.score);assert.equal(g.scoreDetails.complete,true);});
test('rejects invalid cone placement',()=>{const g=createGame([{id:'a'},{id:'b'}]);assert.throws(()=>putCone(g,'b',0,9,9));});
test('rejects guesses with unknown slots or tiles',()=>{let g=setup();g=mayorChoose(g,'a',g.cones.map((c,i)=>({slot:c.slot,tileId:g.drawn[i].id})));const valid=g.cones.map((c,i)=>({slot:c.slot,tileId:g.drawn[i].id}));assert.throws(()=>guess(g,'b',[...valid.slice(0,2),{slot:2,tileId:'not-in-deck'}]));assert.throws(()=>guess(g,'b',[...valid.slice(0,2),{slot:9,tileId:g.drawn[2].id}]));});
test('unmatched location tiles are placed by mayor on corner-only cells',()=>{let g=setup();g=finishRound(g,false);assert.equal(g.phase,'placement');assert.equal(g.pendingTiles.length,3);const p=legalTileCells(g.board)[0];assert.ok(p);g=placeUnmatchedTile(g,'a',g.pendingTiles[0].id,p.x,p.y);assert.equal(g.pendingTiles.length,2);assert.equal(g.phase,'placement');assert.throws(()=>placeUnmatchedTile(g,'a',g.pendingTiles[0].id,p.x,p.y));});

test('AI makes complete, unique physical-tile and face assignments',()=>{let g=createGame([{id:'a'},{id:'b'}]);for(const [i,p] of legalCells(g.board).slice(0,3).entries())g=putCone(g,'b',i,p.x,p.y);g=drawRound(g);const plan=aiMayor(g);assert.equal(plan.length,3);assert.equal(new Set(plan.map(p=>p.tileId)).size,3);assert.ok(plan.every(p=>p.faceIndex===0||p.faceIndex===1));g=mayorChoose(g,'a',plan);const answer=aiGuess(g);assert.equal(answer.length,3);assert.equal(new Set(answer.map(p=>p.tileId)).size,3);});
test('playable physical catalog contains 57 two-sided tiles',()=>{assert.equal(PHYSICAL_TILES.length,57);assert.equal(new Set(PHYSICAL_TILES.map(t=>t.id)).size,57);assert.equal(PHYSICAL_TILES.reduce((n,t)=>n+t.faces.length,0),114);assert.ok(PHYSICAL_TILES.every(t=>t.faces.length===2&&t.faces.every(x=>typeof x==='string'&&x.length>0)));
  assert.ok(PHYSICAL_TILES.every(t=>Array.isArray(t.edgeTreesByFace)&&t.edgeTreesByFace.length===2&&t.edgeTreesByFace.every(edge=>typeof edge==='object'&&['north','east','south','west'].every(side=>edge[side]===true))));
  assert.ok(['north','east','south','west'].every(side=>CITY_HALL_EDGE_TREES[side]===true));
  assert.equal(BONUS_TILES.length,6);
  assert.ok(BONUS_TILES.every(t=>t.edgeTreesByFace.length===2&&t.edgeTreesByFace.every(edge=>['north','east','south','west'].every(side=>edge[side]===true))));});

test('perfect round unlocks white buoy and adds one two-sided bonus tile',()=>{
  let g=setup();g=finishRound(g,true);
  assert.equal(g.bonus,true);
  assert.equal(g.bonusTiles.length,1);
  assert.equal(g.board.filter(t=>t.isBonus).length,1);
  assert.equal(g.phase,'round-complete');
});
test('initial city uses four distinct random location tiles removed from the deck',()=>{
  const g=createGame([{id:'a'},{id:'b'}]);
  const starters=g.board.filter(t=>t.starter);
  assert.equal(starters.length,4);
  assert.equal(new Set(starters.map(t=>t.physicalId)).size,4);
  assert.ok(starters.every(t=>t.faces.includes(t.name)));
  assert.ok(starters.every(t=>!g.deck.some(d=>d.physicalId===t.physicalId)));
  assert.equal(g.board.find(t=>t.name==='Városháza')?.x,0);
});


test('location tile may touch non-coloured bonus edges but not the coloured edge',()=>{
  const board=[{x:0,y:0,name:'A'},{x:1,y:0,name:'Bonus',isBonus:true,blockedSide:'east'},{x:1,y:-1,name:'B'}];
  const legal=legalTileCells(board);
  assert.ok(!legal.some(p=>p.x===2&&p.y===0),'the marked east side must stay clear');
  assert.ok(legal.some(p=>p.x===1&&p.y===1),'a non-blocked bonus edge may be touched if the tile is diagonal to a location');
});

test('bonus coloured edge blocks only the directly adjacent location cell',()=>{
  const board=[{x:0,y:0,name:'A'},{x:1,y:0,name:'Bonus',isBonus:true,blockedSide:'east'},{x:1,y:-1,name:'B'},{x:2,y:-1,name:'C'}];
  const legal=legalTileCells(board);
  assert.ok(!legal.some(p=>p.x===2&&p.y===0),'the directly adjacent east cell is blocked');
  assert.ok(legal.some(p=>p.x===3&&p.y===0),'cells farther away are not blocked by a full row/column wall');
});

test('bonus tile coloured side never touches an existing tile in any rotation',()=>{
  for(let rotation=0;rotation<4;rotation++){
    const side=['east','south','west','north'][rotation];
    const delta={east:[1,0],south:[0,1],west:[-1,0],north:[0,-1]}[side];
    const candidate={x:2,y:2};
    const anchor={x:2,y:1,name:'anchor'};
    const blockedNeighbor={x:candidate.x+delta[0],y:candidate.y+delta[1],name:'blocked neighbor'};
    const board=[anchor,blockedNeighbor];
    assert.ok(!legalBonusCells(board,rotation).some(p=>p.x===candidate.x&&p.y===candidate.y),'rotation '+rotation+' must keep the coloured side clear');
  }
});
test('new bonus tile cannot be placed on an existing bonus coloured-side cell',()=>{
  const board=[{x:0,y:0,name:'A'},{x:1,y:0,name:'Bonus',isBonus:true,blockedSide:'east'}];
  assert.ok(!legalBonusCells(board,0).some(p=>p.x===2&&p.y===0));
});
test('exact tree scorer counts only matching half-tree edges',()=>{
  const board=[{x:0,y:0,edgeTrees:{east:true}},{x:1,y:0,edgeTrees:{west:true}}];
  assert.deepEqual(scoreTreeEdges(board),{score:1,complete:true,unknownEdges:0,connections:1});
  board[1].edgeTrees.west=false;
  assert.equal(scoreTreeEdges(board).score,0);
});
test('exact tree scorer marks missing edge transcription as incomplete',()=>{
  const result=scoreTreeEdges([{x:0,y:0},{x:1,y:0,edgeTrees:{west:true}}]);
  assert.equal(result.complete,false);
  assert.equal(result.unknownEdges,1);
});
test('exact tree scorer respects a bonus tile blocked side',()=>{
  const result=scoreTreeEdges([{x:0,y:0,edgeTrees:{east:true}},{x:1,y:0,isBonus:true,blockedSide:'west'}]);
  assert.equal(result.score,0);
  assert.equal(result.complete,true);
});

test('mayor stores tile rotation and reveal preserves it',()=>{
  let g=setup();
  const mayor=g.players[g.mayor].id,other=g.players.find(p=>p.id!==mayor).id;
  const pairs=g.cones.map((c,i)=>({slot:c.slot,tileId:g.drawn[i].id,faceIndex:0,rotation:i}));
  g=mayorChoose(g,mayor,pairs);
  assert.deepEqual(g.pairs.map(p=>p.rotation),[0,1,2]);
  g=guess(g,other,pairs.map(p=>({slot:p.slot,tileId:p.tileId})));
  g=reveal(g);
  assert.deepEqual(g.board.filter(t=>typeof t.id==='string'&&t.id.startsWith('tile-')).slice(-3).map(t=>t.rotation),[0,1,2]);
});
test('unmatched tile placement validates and stores rotation',()=>{
  let g=setup();g=finishRound(g,false);const p=legalTileCells(g.board)[0],id=g.pendingTiles[0].id;
  assert.throws(()=>placeUnmatchedTile(g,'a',id,p.x,p.y,4));
  g=placeUnmatchedTile(g,'a',id,p.x,p.y,3);
  assert.equal(g.board.at(-1).rotation,3);
});

test('exact final score is returned when every touching edge is transcribed',()=>{
  const g=createGame([{id:'a'},{id:'b'}]);
  g.round=6;g.phase='round-complete';
  g.board=[{id:'a',x:0,y:0,edgeTrees:{east:true}},{id:'b',x:1,y:0,edgeTrees:{west:true}}];
  const finished=nextRound(g);
  assert.equal(finished.score,1);
  assert.equal(finished.exactScore,1);
  assert.equal(finished.scoreDetails.complete,true);
});
test('edge scorer rotates each tile edge before matching',()=>{
  const result=scoreTreeEdges([
    {x:0,y:0,rotation:1,edgeTrees:{north:true}},
    {x:1,y:0,rotation:0,edgeTrees:{west:true}}
  ]);
  assert.equal(result.score,1);
  assert.equal(result.complete,true);
});

test('randomized six-round games never stall across perfect and failed matches',()=>{
  for(let gameNo=0;gameNo<24;gameNo++){
    let g=createGame([{id:'human-a',name:'A'},{id:'human-b',name:'B'}]);
    for(let round=0;round<6;round++){
      const count=g.bonus?4:3,mayor=g.players[g.mayor].id,other=g.players.find(p=>p.id!==mayor).id;
      for(let slot=0;slot<count;slot++){
        const p=legalCells(g.board).find(cell=>!g.cones.some(c=>c.x===cell.x&&c.y===cell.y));
        assert.ok(p,'a legal cone cell should always exist');
        g=putCone(g,g.players[g.deputy].id,slot,p.x,p.y);
      }
      g=drawRound(g);
      const pairs=g.cones.map((c,i)=>({slot:c.slot,tileId:g.drawn[i].id,faceIndex:(i+round)%2,rotation:(i+round)%4}));
      g=mayorChoose(g,mayor,pairs);
      const mode=(gameNo+round)%3;
      const guesses=pairs.map((p,i)=>({slot:p.slot,tileId:g.drawn[mode===0?i:mode===1?(i===0?1:i===1?0:i):(i+1)%count].id}));
      g=guess(g,other,guesses);
      g=reveal(g);
      if(g.phase==='bonus-placement'){
        const p=legalBonusCells(g.board,0)[0];
        assert.ok(p,'a legal bonus tile cell should exist');
        g=placeBonusTile(g,mayor,p.x,p.y,0,0);
      }
      while(g.phase==='placement'){
        const tile=g.pendingTiles[0],p=legalTileCells(g.board)[0];
        assert.ok(p,'a legal diagonal-only unmatched tile cell should exist');
        g=placeUnmatchedTile(g,mayor,tile.id,p.x,p.y,(round+gameNo)%4);
      }
      assert.equal(g.phase,'round-complete');
      if(round<5)g=nextRound(g);
    }
    g=nextRound(g);
    assert.equal(g.phase,'finished');
    assert.equal(g.finalScoreCalculated,true);
  }
});

test('AI can place every unmatched tile without stalling',()=>{let g=setup();g=finishRound(g,false);const actor=g.players[g.mayor].id,moves=aiPlacement(g);assert.equal(moves.length,g.pendingTiles.length);for(const move of moves){assert.ok(legalTileCells(g.board).some(p=>p.x===move.x&&p.y===move.y));g=placeUnmatchedTile(g,actor,move.tileId,move.x,move.y);}assert.equal(g.phase,'round-complete');assert.equal(g.pendingTiles.length,0);});

test('rotated bonus coloured edge does not score a tree',()=>{const result=scoreTreeEdges([{x:0,y:0,isBonus:true,blockedSide:'south',rotation:1,edgeTrees:{north:true,east:true,south:true,west:true}},{x:0,y:1,edgeTrees:{north:true,south:true,east:true,west:true}}]);assert.equal(result.score,0);assert.equal(result.complete,true);});
