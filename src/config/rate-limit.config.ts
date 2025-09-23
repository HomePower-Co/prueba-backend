import { ConfigService } from '@nestjs/config';
import { minutes, ThrottlerModuleOptions } from '@nestjs/throttler';

const rateLimitConfig = (
  configService: ConfigService,
): ThrottlerModuleOptions => ({
  throttlers: [
    {
      ttl: minutes(configService.get<number>('rateLimit.ttl') ?? 1),
      limit: configService.get<number>('rateLimit.limit') ?? 10,
    },
  ],
});

export default rateLimitConfig;
