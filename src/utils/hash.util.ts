import bcrypt from 'bcryptjs';

const saltRounds = Number(process.env.BCRYPT_SALT_ROUNDS) || 10;

export const hashPassword = async (password: string): Promise<string> => {
  return bcrypt.hash(password, saltRounds);
};

export const verifyPassword = async (password: string, hash: string): Promise<boolean> => {
  return bcrypt.compare(password, hash);
};
