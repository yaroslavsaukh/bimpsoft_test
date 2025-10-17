import { AccountRepository } from './account.repository';
import { hashPassword, verifyPassword } from '../../utils/hash.util';
import { User } from '@prisma/client';
import { LoginDto, RegisterDto } from './dto';

export class AccountService {
  constructor(private readonly repository: AccountRepository) {}

  async register(dto: RegisterDto): Promise<User> {
    const existing = await this.repository.findByLogin(dto.login);
    if (existing) {
      throw new Error('Login already exists');
    }

    const hashed = await hashPassword(dto.password);
    return this.repository.create({ login: dto.login, password: hashed });
  }

  async validate(dto: LoginDto): Promise<User> {
    const user = await this.repository.findByLogin(dto.login);
    if (!user) throw new Error('Invalid credentials');

    const isPasswordValid = await verifyPassword(dto.password, user.password);
    if (!isPasswordValid) throw new Error('Invalid credentials');

    return user;
  }
}
