import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Por favor ingresa un email válido'),
  password: z
    .string()
    .min(16, 'Por políticas de seguridad la contraseña exige 16 caracteres alfanuméricos.')
    .max(16, 'La contraseña solo puede tener máximo 16 dígitos.')
    .regex(/^[a-zA-Z0-9]{16}$/, 'La contraseña contiene caracteres prohibidos, únicamente alfanuméricos permitidos.'),
});
