import { PrismaClient, User } from '@prisma/client';

export class AccountRepository {
  constructor(private prisma: PrismaClient) {}

  async create(data: { login: string; password: string }): Promise<User> {
    return this.prisma.user.create({ data });
  }

  async findByLogin(login: string): Promise<User | null> {
    return this.prisma.user.findUnique({ where: { login } });
  }
}
