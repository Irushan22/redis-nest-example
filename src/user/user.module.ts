import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { CacheModule } from '@nestjs/cache-manager';
import { CacheModuleRedis } from 'src/cache/cache.module';

@Module({
  imports: [CacheModuleRedis],
  controllers: [UserController],
  providers: [UserService],
})
export class UserModule {}
