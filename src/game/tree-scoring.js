const SIDES=['north','east','south','west'];
const opposite={north:'south',east:'west',south:'north',west:'east'};
const rotate=(side,turns)=>SIDES[(SIDES.indexOf(side)+((turns%4)+4)%4)%4];

function edgeState(tile,side){
  if(tile.isBonus&&tile.blockedSide===side)return false;
  const edges=tile.edgeTrees;
  if(!edges||typeof edges!=='object')return null;
  const sourceSide=rotate(side,-(Number(tile.rotation)||0));
  return typeof edges[sourceSide]==='boolean'?edges[sourceSide]:null;
}

/**
 * Count completed half-tree pairs along orthogonally adjacent tile edges.
 * Returns incomplete while any touching pair has an unknown edge.
 */
export function scoreTreeEdges(board){
  const at=new Map(board.map(tile=>[tile.x+','+tile.y,tile]));
  let score=0,unknownEdges=0,connections=0;
  for(const tile of board){
    for(const side of ['east','south']){
      const [dx,dy]=side==='east'?[1,0]:[0,1];
      const neighbor=at.get((tile.x+dx)+','+(tile.y+dy));
      if(!neighbor)continue;
      connections++;
      const a=edgeState(tile,side),b=edgeState(neighbor,opposite[side]);
      if(a===false||b===false)continue;
      if(a===true&&b===true)score++;
      else unknownEdges++;
    }
  }
  return {score,complete:unknownEdges===0,unknownEdges,connections};
}
