import Fastify from 'fastify';
import dotenv from 'dotenv';
import prismaPlugin from './plugins/prisma.plugin';
import authPlugin from './plugins/auth.plugin';
import multipartPlugin from './plugins/multipart.plugin';
import accountRoutes from './modules/account/account.routes';
import messageRoutes from './modules/message/message.routes';
import fastifyJwt from '@fastify/jwt';

dotenv.config();

export const buildApp = () => {
  const app = Fastify({ logger: true });

  app.register(fastifyJwt, {
    secret: process.env.JWT_SECRET || 'super-secret',
  });

  app.register(prismaPlugin);
  app.register(authPlugin);
  app.register(multipartPlugin);

  app.register(accountRoutes, { prefix: '/account' });
  app.register(messageRoutes, { prefix: '/message' });

  return app;
};
