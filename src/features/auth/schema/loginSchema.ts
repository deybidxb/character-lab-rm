import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Por favor ingresa un email válido'),
  password: z
    .string()
    .min(9, 'La contraseña exige al menos 9 caracteres.')
    .max(20, 'La contraseña solo puede tener máximo 20 caracteres.')
    .regex(/^[a-zA-Z0-9]{9,20}$/, 'La contraseña contiene caracteres prohibidos, únicamente alfanuméricos permitidos.'),
});
