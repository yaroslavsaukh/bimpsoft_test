import { FastifyInstance } from 'fastify';
import { messageController } from './message.controller';
import { CreateTextMessageRequest, MessageListRequest, MessageContentRequest } from './dto';

export default async function messageRoutes(fastify: FastifyInstance) {
  const controller = messageController(fastify);

  fastify.post<CreateTextMessageRequest>(
    '/text',
    { preHandler: fastify.authenticate },
    controller.createText,
  );

  fastify.post('/file', { preHandler: fastify.authenticate }, controller.uploadFile);

  fastify.get<MessageListRequest>('/list', { preHandler: fastify.authenticate }, controller.list);

  fastify.get<MessageContentRequest>(
    '/content',
    { preHandler: fastify.authenticate },
    controller.content,
  );
}
