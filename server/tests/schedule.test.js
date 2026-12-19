import test from 'node:test';
import assert from 'node:assert/strict';
import {isScheduleActiveOnDate} from '../src/schedule-rules.js';
test('schedule matches configured weekday',()=>{const s={start_date:'2026-12-01',end_date:null,days_of_week:'[1,3,5]'};assert.equal(isScheduleActiveOnDate(s,'2026-12-21'),true);assert.equal(isScheduleActiveOnDate(s,'2026-12-22'),false);});
test('schedule respects date boundaries',()=>{const s={start_date:'2026-12-10',end_date:'2026-12-20',days_of_week:'[0,1,2,3,4,5,6]'};assert.equal(isScheduleActiveOnDate(s,'2026-12-09'),false);assert.equal(isScheduleActiveOnDate(s,'2026-12-21'),false);assert.equal(isScheduleActiveOnDate(s,'2026-12-20'),true);});
test('invalid dates and malformed schedules are inactive',()=>{assert.equal(isScheduleActiveOnDate({start_date:'2026-01-01',days_of_week:'broken'},'2026-01-02'),false);assert.equal(isScheduleActiveOnDate({start_date:'2026-01-01',days_of_week:'[5]'},'nope'),false);});
