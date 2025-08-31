import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { CacheModule } from '@nestjs/cache-manager';
import { createKeyv } from '@keyv/redis';
import { Keyv } from 'keyv';
import { CacheableMemory } from 'cacheable';
import { CacheModuleRedis } from './cache/cache.module';

@Module({
  imports: [UserModule, CacheModuleRedis],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
