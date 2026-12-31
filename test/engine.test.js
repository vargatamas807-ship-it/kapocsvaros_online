import test from 'node:test';
import assert from 'node:assert/strict';
import {createGame,drawRound,legalCells,putCone,mayorChoose,guess,reveal,nextRound} from '../src/game/engine.js';
function round(g){const count=g.bonus?4:3;for(const [i,p] of legalCells(g.board).slice(0,count).entries())g=putCone(g,g.players[g.deputy].id,i,p.x,p.y);g=drawRound(g);g=mayorChoose(g,g.players[g.mayor].id,g.cones.map((c,i)=>({slot:c.slot,tileId:g.drawn[i].id})));const other=g.players.find(p=>p.id!==g.players[g.mayor].id);g=guess(g,other.id,g.cones.map((c,i)=>({slot:c.slot,tileId:g.drawn[i].id})));return reveal(g);}
test('six-round flow and fourth cone unlock',()=>{let g=drawRound(createGame([{id:'a',name:'A'},{id:'b',name:'B'}]));g=round(g);assert.equal(g.bonus,true);for(let i=1;i<6;i++){g=nextRound(g);assert.equal(g.drawn.length,4);g=round(g);}assert.equal(nextRound(g).phase,'finished');});
test('rejects invalid cone placement',()=>{const g=createGame([{id:'a'},{id:'b'}]);assert.throws(()=>putCone(g,'b',0,9,9));});

test('rejects guesses with unknown slots or tiles',()=>{let g=drawRound(createGame([{id:'a'},{id:'b'}]));for(const [i,p] of legalCells(g.board).slice(0,3).entries())g=putCone(g,'b',i,p.x,p.y);g=drawRound(g);g=mayorChoose(g,'a',g.cones.map((c,i)=>({slot:c.slot,tileId:g.drawn[i].id})));const valid=g.cones.map((c,i)=>({slot:c.slot,tileId:g.drawn[i].id}));assert.throws(()=>guess(g,'b',[...valid.slice(0,2),{slot:2,tileId:'not-in-deck'}]));assert.throws(()=>guess(g,'b',[...valid.slice(0,2),{slot:9,tileId:g.drawn[2].id}]));});
