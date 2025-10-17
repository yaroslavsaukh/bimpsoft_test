import fp from 'fastify-plugin';
import multipart from '@fastify/multipart';
import fs from 'fs';

export default fp(async (fastify) => {
  fastify.register(multipart, {
    limits: { fileSize: 10_000_000 }
  });

  if (!fs.existsSync('./uploads')) fs.mkdirSync('./uploads');
});
