import bcryptjs from 'bcryptjs';
import { SignJWT, jwtVerify } from 'jose';

/**
 * Representación de un usuario mockeado.
 * @typedef {Object} MockUser
 * @property {string} email - Correo del usuario.
 * @property {string[]} hashedPasswords - Arreglo con tres contraseñas cifradas. Cada una será de 16 caracteres alfanuméricos ingresada posteriormente por el usuario de forma manual.
 */

const mockDatabase: Record<string, MockUser> = {
  'usuario1@admin.com': {
    email: 'usuario1@admin.com',
    hashedPasswords: [
      /* PLACEHOLDER 1: Insertar hash de bcrypt aquí */ '$2a$12$R0rYgG.eZgR.R208S0Yx9OaW/aPZ3J4E4YkV.mFk0/Q8mN5R5s89O', // hash temporal 
      /* PLACEHOLDER 2: Insertar hash de bcrypt aquí */ '', 
      /* PLACEHOLDER 3: Insertar hash de bcrypt aquí */ '', 
    ],
  },
  'usuario2@admin.com': {
    email: 'usuario2@admin.com',
    hashedPasswords: [
      /* PLACEHOLDER 1: Insertar hash de bcrypt aquí */ '', 
      /* PLACEHOLDER 2: Insertar hash de bcrypt aquí */ '', 
      /* PLACEHOLDER 3: Insertar hash de bcrypt aquí */ '', 
    ],
  },
  'usuario3@admin.com': {
    email: 'usuario3@admin.com',
    hashedPasswords: [
      /* PLACEHOLDER 1: Insertar hash de bcrypt aquí */ '', 
      /* PLACEHOLDER 2: Insertar hash de bcrypt aquí */ '', 
      /* PLACEHOLDER 3: Insertar hash de bcrypt aquí */ '', 
    ],
  },
};

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET || 'llave_secreta_super_segura_de_caida_libre_xtreme');

/**
 * Valida las credenciales en la bbdd mock.
 *
 * @param {string} email - El email ingresado en el formulario.
 * @param {string} password - La contraseña en texto plano para cotejar.
 * @returns {Promise<MockUser | null>} Retorna el objeto del usuario si la verificación es exitosa o null si falla.
 */
export async function authenticateCredentials(email: string, password: string): Promise<MockUser | null> {
  const user = mockDatabase[email];

  if (!user) {
    return null;
  }

  for (const storedHash of user.hashedPasswords) {
    if (!storedHash) continue;

    const isValid = await bcryptjs.compare(password, storedHash);
    if (isValid) {
      return user;
    }
  }

  return null;
}

/**
 * Genera el JSON Web Token de sesión.
 */
export async function createSessionToken(user: MockUser): Promise<string> {
  const token = await new SignJWT({ email: user.email })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('24h') 
    .sign(JWT_SECRET);

  return token;
}

export async function verifyToken(token: string): Promise<any | null> {
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    return payload;
  } catch (error) {
    return null;
  }
}
