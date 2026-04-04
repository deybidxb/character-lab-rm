'use server';

import { cookies } from 'next/headers';
import { loginSchema } from '@/features/auth/schema/loginSchema';
import { authenticateCredentials, createSessionToken } from '@/lib/auth';

/**
 * Interface para reportar el estado del request.
 */
export type ActionState = {
  success: boolean;
  message: string;
};

/**
 * Server Action para Authentication.
 */
export async function loginAction(prevState: ActionState, formData: FormData): Promise<ActionState> {
  try {
    const emailRaw = formData.get('email') as string;
    const passwordRaw = formData.get('password') as string;

    const validatedFields = loginSchema.safeParse({
      email: emailRaw,
      password: passwordRaw,
    });

    if (!validatedFields.success) {
      return {
        success: false,
        message: validatedFields.error.issues[0]?.message || 'Verifique los parámetros ingresados.',
      };
    }

    const { email, password } = validatedFields.data;
    const authenticatedUser = await authenticateCredentials(email, password);

    if (!authenticatedUser) {
      return {
        success: false,
        message: 'No existen registros que coincidan con la combinación de email y contraseña.',
      };
    }

    const token = await createSessionToken(authenticatedUser);
    const cookieStore = await cookies();
    cookieStore.set({
      name: 'auth_session_token',
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 24 * 60 * 60,
      path: '/',
    });

    return {
      success: true,
      message: 'Autenticación Exitosa. Iniciando entorno...',
    };
  } catch (error) {
    return {
      success: false,
      message: 'Se produjo un error de conexión con la infraestructura principal de validación.',
    };
  }
}
