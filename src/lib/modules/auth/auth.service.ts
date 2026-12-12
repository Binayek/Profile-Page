// src/lib/modules/auth/auth.service.ts
import prisma from '@/lib/db';
import { changePasswordSchema } from '@/lib/validations/auth';
import bcrypt from 'bcryptjs';
import { z } from 'zod'; 

export const AuthService = {
//  verifyUser: async (email: string, password: string) => {
//    const user = await prisma.user.findUnique({ where: { email } });
//    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
//      return null; 
//    }

//    const { passwordHash: _, ...userWithoutPassword } = user;
//    return userWithoutPassword;
//  },

  verifyUser: async (email: string, password: string) => {
  console.log('[auth] verifyUser called', {
    email: JSON.stringify(email), // reveals stray spaces
    passwordLength: password?.length,
    dbHost: process.env.DATABASE_URL?.split('@').pop(), // host only, no password
  });

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    console.log('[auth] user not found');
    return null;
  }

  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) {
    console.log('[auth] password mismatch');
    return null;
  }

  const { passwordHash: _, ...userWithoutPassword } = user;
  return userWithoutPassword;
},

  changePassword: async (userId: string, data: z.infer<typeof changePasswordSchema>) => {
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) {
      throw { message: 'User not found.', statusCode: 404 };
    }

    const isPasswordMatch = await bcrypt.compare(data.oldPassword, user.passwordHash);
    if (!isPasswordMatch) {
      throw { message: 'Incorrect old password.', statusCode: 401 };
    }

    const hashedNewPassword = await bcrypt.hash(data.newPassword, 10);
    await prisma.user.update({
      where: { id: userId },
      data: { passwordHash: hashedNewPassword },
    });

    return { message: 'Password updated successfully.' };
  },
};