import { MessageRepository } from './message.repository';
import { Message } from '@prisma/client';
import fs from 'fs';
import { CreateTextMessageDto } from './dto';

export class MessageService {
  constructor(private repository: MessageRepository) {}

  async createTextMessage(userId: string, dto: CreateTextMessageDto): Promise<Message> {
    return this.repository.createText(userId, dto.content);
  }

  async createFileMessage(
    userId: string,
    originalName: string,
    filePath: string,
    mimeType: string,
  ): Promise<Message> {
    if (!fs.existsSync(filePath)) {
      throw new Error('Uploaded file missing on disk');
    }
    return this.repository.createFile(userId, originalName, filePath, mimeType);
  }

  async listMessages(skip: number, take: number): Promise<Message[]> {
    return this.repository.list(skip, take);
  }

  async getMessage(uuid: string): Promise<Message | null> {
    return this.repository.findByUuid(uuid);
  }
}
