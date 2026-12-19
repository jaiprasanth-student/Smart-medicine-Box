import {db} from './db.js';
import {isScheduleActiveOnDate} from './schedule-rules.js';
export {isScheduleActiveOnDate};
export function ensureDoseRows(userId,date){const rows=db.prepare("SELECT s.* FROM schedules s JOIN medicines m ON m.id=s.medicine_id WHERE s.user_id=? AND s.active=1 AND m.active=1").all(userId);const insert=db.prepare("INSERT OR IGNORE INTO dose_logs(user_id,medicine_id,schedule_id,dose_date,scheduled_time,status) VALUES(?,?,?,?,?,'pending')");const tx=db.transaction(()=>{for(const s of rows)if(isScheduleActiveOnDate(s,date))insert.run(userId,s.medicine_id,s.id,date,s.scheduled_time);});tx();}
