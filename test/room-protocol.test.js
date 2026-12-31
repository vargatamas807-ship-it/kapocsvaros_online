import test from 'node:test'; import assert from 'node:assert/strict'; import { validateRoomMessage } from '../src/online/room-protocol.js';
const valid={type:'command',messageId:'message_1234',roomCode:'AB12',sentAt:123};
test('accepts valid command envelope',()=>assert.equal(validateRoomMessage(valid,'command').valid,true));
test('rejects wrong type',()=>assert.equal(validateRoomMessage(valid,'snapshot').reason,'WRONG_TYPE'));
test('rejects malformed message id',()=>assert.equal(validateRoomMessage({...valid,messageId:'x'},'command').reason,'INVALID_MESSAGE_ID'));
test('rejects malformed room code',()=>assert.equal(validateRoomMessage({...valid,roomCode:'bad room'},'command').reason,'INVALID_ROOM_CODE'));
