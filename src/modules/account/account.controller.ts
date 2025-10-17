import { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import { AccountService } from './account.service';
import { AccountRepository } from './account.repository';
import { RegisterDto, LoginDto } from './dto';
import { AccountResponseDto, LoginResponseDto, ErrorResponseDto } from './dto/response.dto';
import { generateBasicToken } from '../../utils/token.util';

export const accountController = (fastify: FastifyInstance) => {
  const service = new AccountService(new AccountRepository(fastify.prisma));

  return {
    register: async (
      req: FastifyRequest<{ Body: RegisterDto }>,
      reply: FastifyReply,
    ): Promise<void> => {
      try {
        const createdUser = await service.register(req.body);
        const response: AccountResponseDto = {
          uuid: createdUser.uuid,
          login: createdUser.login,
          createdAt: createdUser.createdAt,
        };
        reply.code(201).send(response);
      } catch (err) {
        const error: ErrorResponseDto = { message: (err as Error).message };
        reply.status(400).send(error);
      }
    },

    login: async (req: FastifyRequest<{ Body: LoginDto }>, reply: FastifyReply): Promise<void> => {
      try {
        const user = await service.validate(req.body);
        const token = generateBasicToken(req.body.login, req.body.password);
        const response: LoginResponseDto = {
          token,
          user: {
            uuid: user.uuid,
            login: user.login,
            createdAt: user.createdAt,
          },
        };
        reply.send(response);
      } catch (err) {
        const error: ErrorResponseDto = { message: (err as Error).message };
        reply.status(401).send(error);
      }
    },
  };
};
