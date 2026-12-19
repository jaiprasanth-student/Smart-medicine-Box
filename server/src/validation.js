import {z} from 'zod';
const time=z.string().regex(/^([01][0-9]|2[0-3]):[0-5][0-9]$/);
const date=z.string().regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/).refine(v=>{const d=new Date(v+'T00:00:00.000Z');return !Number.isNaN(d.getTime())&&d.toISOString().slice(0,10)===v;},'Use a valid YYYY-MM-DD date.');
export const registerSchema=z.object({name:z.string().trim().min(2).max(60),email:z.string().trim().email().max(254),password:z.string().min(8).max(100)});
export const loginSchema=z.object({email:z.string().trim().email().max(254),password:z.string().min(1).max(100)});
export const medicineSchema=z.object({name:z.string().trim().min(2).max(80),dosage:z.string().trim().min(1).max(80),form:z.string().trim().min(2).max(30).default('Tablet'),instructions:z.string().trim().max(300).default(''),stock:z.number().int().min(0).max(100000),refillThreshold:z.number().int().min(0).max(100000).default(5),unitsPerDose:z.number().int().min(1).max(50).default(1),effectiveDate:date.optional(),schedules:z.array(z.object({time,days:z.array(z.number().int().min(0).max(6)).min(1).max(7)})).min(1).max(8)});
export const doseStatusSchema=z.object({status:z.enum(['taken','missed','skipped']),note:z.string().trim().max(200).default('')});
