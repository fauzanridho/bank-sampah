import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().min(2, "Nama minimal 2 karakter"),
  email: z.string().email("Email tidak valid"),
  password: z.string().min(6, "Password minimal 6 karakter"),
  phone: z.string().optional(),
  address: z.string().optional(),
});

export const loginSchema = z.object({
  email: z.string().email("Email tidak valid"),
  password: z.string().min(1, "Password diperlukan"),
});

export const transactionSchema = z.object({
  wasteType: z.enum([
    "PLASTIK",
    "KERTAS",
    "LOGAM",
    "KACA",
    "ORGANIK",
    "ELEKTRONIK",
  ]),
  weight: z.number().min(0.1, "Berat minimal 0.1 kg"),
  notes: z.string().optional(),
});

export const scheduleSchema = z.object({
  date: z.string().min(1, "Tanggal diperlukan"),
  time: z.string().min(1, "Waktu diperlukan"),
  address: z.string().min(5, "Alamat minimal 5 karakter"),
  notes: z.string().optional(),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type TransactionInput = z.infer<typeof transactionSchema>;
export type ScheduleInput = z.infer<typeof scheduleSchema>;
