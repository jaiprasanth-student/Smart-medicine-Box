import {z} from 'zod';
const time=z.string().regex(/^([01]\\d|2[0-3]):[0-5]\\d$/);
export const registerSchema=z.object({name:z.string().trim().min(2).max(60),email:z.string().email().max(254),password:z.string().min(8).max(100)});
export const loginSchema=z.object({email:z.string().email().max(254),password:z.string().min(1).max(100)});
export const medicineSchema=z.object({name:z.string().trim().min(2).max(80),dosage:z.string().trim().min(1).max(80),form:z.string().default('Tablet'),instructions:z.string().max(300).default(''),stock:z.number().int().min(0),refillThreshold:z.number().int().min(0).default(5),unitsPerDose:z.number().int().min(1).default(1),effectiveDate:z.string().regex(/^\\d{4}-\\d{2}-\\d{2}$/).optional(),schedules:z.array(z.object({time,days:z.array(z.number().int().min(0).max(6)).min(1).max(7)})).min(1).max(8)});
export const doseStatusSchema=z.object({status:z.enum(['taken','missed','skipped']),note:z.string().max(200).default('')});
