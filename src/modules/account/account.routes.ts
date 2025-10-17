import { FastifyInstance } from 'fastify';
import { accountController } from './account.controller';

export default async function accountRoutes(fastify: FastifyInstance) {
  const controller = accountController(fastify);

  fastify.post('/register', controller.register);
  fastify.post('/login', controller.login);
}
