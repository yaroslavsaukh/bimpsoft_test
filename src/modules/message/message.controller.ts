import { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import { MessageService } from './message.service';
import { MessageRepository } from './message.repository';
import fs from 'fs';
import path from 'path';
import { CreateTextMessageDto, MessageListQuery } from './dto';

interface MessageContentQuery {
  uuid: string;
}

export const messageController = (fastify: FastifyInstance) => {
  const service = new MessageService(new MessageRepository(fastify.prisma));

  return {
    createText: async (
      req: FastifyRequest<{ Body: CreateTextMessageDto }>,
      reply: FastifyReply,
    ) => {
      if (!req.user) {
        reply.status(401).send({ message: 'Unauthorized' });
        return;
      }

      try {
        const message = await service.createTextMessage(req.user.uuid, req.body);
        reply.code(201).send(message);
      } catch (err) {
        reply.status(400).send({ message: (err as Error).message });
      }
    },

    uploadFile: async (req: FastifyRequest, reply: FastifyReply) => {
      if (!req.user) {
        reply.status(401).send({ message: 'Unauthorized' });
        return;
      }

      const file = await req.file();
      if (!file) {
        reply.status(400).send({ message: 'No file provided' });
        return;
      }

      const safeFilename = `${Date.now()}-${file.filename}`;
      const uploadDir = path.join(process.cwd(), 'uploads');
      const destPath = path.join(uploadDir, safeFilename);

      await new Promise<void>((resolve, reject) => {
        const writeStream = fs.createWriteStream(destPath);
        file.file.pipe(writeStream);
        file.file.on('end', () => resolve());
        file.file.on('error', (err) => reject(err));
      });

      try {
        const message = await service.createFileMessage(
          req.user.uuid,
          file.filename,
          destPath,
          file.mimetype,
        );
        reply.code(201).send(message);
      } catch (err) {
        reply.status(500).send({ message: (err as Error).message });
      }
    },

    list: async (req: FastifyRequest<{ Querystring: MessageListQuery }>, reply: FastifyReply) => {
      if (!req.user) {
        reply.status(401).send({ message: 'Unauthorized' });
        return;
      }

      const skip = Number(req.query.skip ?? '0');
      const take = Number(req.query.take ?? '20');

      try {
        const messages = await service.listMessages(skip, take);
        reply.send(messages);
      } catch (err) {
        reply.status(500).send({ message: (err as Error).message });
      }
    },

    // Отримання вмісту повідомлення
    content: async (
      req: FastifyRequest<{ Querystring: MessageContentQuery }>,
      reply: FastifyReply,
    ) => {
      if (!req.user) {
        reply.status(401).send({ message: 'Unauthorized' });
        return;
      }

      const { uuid } = req.query;
      if (!uuid) {
        reply.status(400).send({ message: 'Missing uuid' });
        return;
      }

      try {
        const message = await service.getMessage(uuid);
        if (!message) {
          reply.status(404).send({ message: 'Message not found' });
          return;
        }

        if (message.type === 'TEXT') {
          reply.type('text/plain').send(message.content);
          return;
        }

        if (message.type === 'FILE' && message.filePath) {
          if (!fs.existsSync(message.filePath)) {
            reply.status(404).send({ message: 'File missing on disk' });
            return;
          }

          const mime = message.mimeType ?? 'application/octet-stream';
          reply.header('Content-Type', mime);
          const stream = fs.createReadStream(message.filePath);
          reply.send(stream);
          return;
        }

        reply.status(400).send({ message: 'Unsupported message type' });
      } catch (err) {
        reply.status(500).send({ message: (err as Error).message });
      }
    },
  };
};
