export const TURN_PHASES = Object.freeze(['cone_placement','mayor_plan','discussion','reveal','placement','round_complete','finished']);
const MAX_ROUNDS = 6;
function assertCampaign(s) {
  if (!s || !Array.isArray(s.players) || s.players.length < 2 || s.players.length > 6) throw new TypeError('Campaign requires 2–6 players');
  if (!Number.isInteger(s.round) || s.round < 1 || s.round > MAX_ROUNDS) throw new TypeError('Invalid round');
  if (!TURN_PHASES.includes(s.phase)) throw new TypeError('Invalid phase');
  if (!Number.isInteger(s.mayorIndex) || s.mayorIndex < 0 || s.mayorIndex >= s.players.length) throw new TypeError('Invalid mayor index');
  if (!Number.isInteger(s.deputyIndex) || s.deputyIndex < 0 || s.deputyIndex >= s.players.length || s.deputyIndex === s.mayorIndex) throw new TypeError('Invalid deputy index');
}
export function createCampaign(players) {
  if (!Array.isArray(players) || players.length < 2 || players.length > 6) throw new TypeError('Kapocsváros requires 2–6 players');
  const ids = players.map(p => p?.id);
  if (ids.some(id => typeof id !== 'string' || !id.trim()) || new Set(ids).size !== ids.length) throw new TypeError('Player ids must be unique non-empty strings');
  const state = { players: structuredClone(players), round: 1, phase: 'cone_placement', mayorIndex: 0, deputyIndex: 1, conesAvailable: 3, perfectRounds: 0, bonusTilesEarned: 0, completedRounds: 0 };
  assertCampaign(state); return state;
}
export function advancePhase(campaign) {
  assertCampaign(campaign);
  if (campaign.phase === 'finished' || campaign.phase === 'round_complete') throw new Error('Round must be completed before advancing');
  const index = TURN_PHASES.indexOf(campaign.phase);
  return { ...structuredClone(campaign), phase: TURN_PHASES[index + 1] };
}
export function completeRound(campaign, { perfect = false } = {}) {
  assertCampaign(campaign);
  if (campaign.phase !== 'round_complete') throw new Error('Only a round_complete campaign can finish a round');
  const next = structuredClone(campaign);
  next.completedRounds += 1;
  if (perfect) { next.perfectRounds += 1; next.bonusTilesEarned += 1; next.conesAvailable = 4; }
  if (next.round === MAX_ROUNDS) { next.phase = 'finished'; return next; }
  next.round += 1;
  next.mayorIndex = campaign.deputyIndex;
  next.deputyIndex = (next.mayorIndex + 1) % next.players.length;
  next.phase = 'cone_placement';
  return next;
}
export function getRoundRoles(campaign) {
  assertCampaign(campaign);
  return { mayor: campaign.players[campaign.mayorIndex], deputy: campaign.players[campaign.deputyIndex] };
}
