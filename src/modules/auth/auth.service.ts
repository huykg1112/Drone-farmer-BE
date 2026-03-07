import {
  Injectable,
  UnauthorizedException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ConfigService } from '@nestjs/config';
import { EventEmitter2 } from '@nestjs/event-emitter';
import * as bcrypt from 'bcryptjs';
import { UserRepository } from './repositories/user.repository';
import { Session } from './entities/session.entity';
import { RegisterDto, LoginDto, RefreshTokenDto } from './dto/auth.dto';
import { User } from './entities/user.entity';

@Injectable()
export class AuthService {
  constructor(
    private userRepo: UserRepository,
    @InjectRepository(Session)
    private sessionRepo: Repository<Session>,
    private jwtService: JwtService,
    private config: ConfigService,
    private eventEmitter: EventEmitter2,
  ) {}

  async register(dto: RegisterDto): Promise<{ accessToken: string; refreshToken: string }> {
    if (!dto.phone && !dto.email) {
      throw new BadRequestException('Phải cung cấp phone hoặc email');
    }

    const existing = dto.phone
      ? await this.userRepo.findByPhone(dto.phone)
      : await this.userRepo.findByEmail(dto.email!);

    if (existing) throw new ConflictException('Người dùng đã tồn tại');

    const passwordHash = await bcrypt.hash(dto.password, 12);
    const user = await this.userRepo.create({
      phone: dto.phone,
      email: dto.email,
      passwordHash,
      isActive: true,
    });

    this.eventEmitter.emit('auth.user.registered', { userId: user.id });
    return this.generateTokens(user);
  }

  async login(dto: LoginDto): Promise<{ accessToken: string; refreshToken: string }> {
    const user = dto.phone
      ? await this.userRepo.findByPhone(dto.phone)
      : await this.userRepo.findByEmail(dto.email!);

    if (!user || !user.isActive) throw new UnauthorizedException('Thông tin đăng nhập không đúng');

    const valid = await bcrypt.compare(dto.password, user.passwordHash);
    if (!valid) throw new UnauthorizedException('Thông tin đăng nhập không đúng');

    this.eventEmitter.emit('auth.user.logged_in', { userId: user.id });
    return this.generateTokens(user);
  }

  async refresh(dto: RefreshTokenDto): Promise<{ accessToken: string }> {
    const session = await this.sessionRepo.findOne({
      where: { refreshToken: dto.refreshToken },
      relations: ['user'],
    });

    if (!session || session.expiresAt < new Date()) {
      throw new UnauthorizedException('Refresh token không hợp lệ hoặc đã hết hạn');
    }

    const roles = session.user.roles?.map((r) => r.name) ?? [];
    const accessToken = this.jwtService.sign({ sub: session.userId, roles });
    return { accessToken };
  }

  async logout(userId: string): Promise<void> {
    await this.sessionRepo.delete({ userId });
  }

  private async generateTokens(user: User): Promise<{ accessToken: string; refreshToken: string }> {
    const roles = user.roles?.map((r) => r.name) ?? [];
    const payload = { sub: user.id, roles };

    const accessToken = this.jwtService.sign(payload, {
      expiresIn: this.config.get('JWT_EXPIRES_IN', '15m'),
    });

    const refreshToken = this.jwtService.sign(payload, {
      secret: this.config.get('JWT_REFRESH_SECRET'),
      expiresIn: this.config.get('JWT_REFRESH_EXPIRES_IN', '7d'),
    });

    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7);
    await this.sessionRepo.save({ userId: user.id, refreshToken, expiresAt });

    return { accessToken, refreshToken };
  }
}
