import test from 'node:test';
import assert from 'node:assert/strict';
import { nextRenewal } from './renewal.js';

test('monthly renewal preserves Jan 31 anchor after February clamp',()=>{
 assert.equal(nextRenewal('2026-01-31','monthly',new Date('2026-03-01')).toISOString().slice(0,10),'2026-03-31');
});
test('monthly renewal clamps Jan 31 to February 28 in a non-leap year',()=>{
 assert.equal(nextRenewal('2025-01-31','monthly',new Date('2025-02-01')).toISOString().slice(0,10),'2025-02-28');
});
test('monthly renewal clamps Jan 31 to February 29 in a leap year',()=>{
 assert.equal(nextRenewal('2024-01-31','monthly',new Date('2024-02-01')).toISOString().slice(0,10),'2024-02-29');
});
test('yearly renewal keeps leap-day anniversary clamped',()=>{
 assert.equal(nextRenewal('2024-02-29','yearly',new Date('2025-03-01')).toISOString().slice(0,10),'2026-02-28');
});
test('rejects unsupported billing cycle',()=>{
 assert.throws(()=>nextRenewal('2025-01-01','weekly'),/Invalid billing cycle/);
});
