import fp from 'fastify-plugin';
import { FastifyRequest, FastifyReply } from 'fastify';
import { verifyPassword } from '../utils/hash.util';
import { User } from '@prisma/client';

declare module 'fastify' {
  interface FastifyInstance {
    authenticate: (req: FastifyRequest, reply: FastifyReply) => Promise<void>;
  }
}

export default fp(async (fastify) => {
  fastify.decorate(
    'authenticate',
    async (req: FastifyRequest, reply: FastifyReply): Promise<void> => {
      const authHeader = req.headers.authorization;

      if (!authHeader || !authHeader.startsWith('Basic ')) {
        reply.status(401).send({ message: 'Unauthorized' });
        return;
      }

      const base64Credentials = authHeader.split(' ')[1];
      let decoded: string;

      try {
        decoded = Buffer.from(base64Credentials, 'base64').toString('utf8');
      } catch {
        reply.status(400).send({ message: 'Invalid authorization header' });
        return;
      }

      const [login, password] = decoded.split(':');
      if (!login || !password) {
        reply.status(400).send({ message: 'Invalid authorization format' });
        return;
      }

      const user = await fastify.prisma.user.findUnique({ where: { login } });
      if (!user || !(await verifyPassword(password, user.password))) {
        reply.status(401).send({ message: 'Invalid credentials' });
        return;
      }

      req.user = user;
    },
  );
});
