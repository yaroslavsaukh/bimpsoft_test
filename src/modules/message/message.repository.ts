import { PrismaClient, Message } from '@prisma/client';

export class MessageRepository {
  constructor(private prisma: PrismaClient) {}

  async createText(userId: string, content: string): Promise<Message> {
    return this.prisma.message.create({
      data: {
        type: 'TEXT',
        content,
        userId,
      },
    });
  }

  async createFile(
    userId: string,
    content: string,
    filePath: string,
    mimeType: string,
  ): Promise<Message> {
    return this.prisma.message.create({
      data: {
        type: 'FILE',
        content,
        filePath,
        mimeType,
        userId,
      },
    });
  }

  async list(skip: number, take: number): Promise<Message[]> {
    return this.prisma.message.findMany({
      skip,
      take,
      orderBy: { createdAt: 'desc' },
    });
  }

  async findByUuid(uuid: string): Promise<Message | null> {
    return this.prisma.message.findUnique({ where: { uuid } });
  }
}
