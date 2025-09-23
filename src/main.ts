import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';
import { SwaggerModule } from '@nestjs/swagger';
import { swaggerConfig } from './config';
import { Express } from 'express';
import helmet from 'helmet';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);

  const swaggerPath = configService.get<string>('swaggerPath') || 'api';

  const documentFactory = () =>
    SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup(swaggerPath, app, documentFactory);

  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
      forbidNonWhitelisted: true,
      skipUndefinedProperties: true,
    }),
  );

  const expressApp = app.getHttpAdapter().getInstance() as Express;

  /**
   * Por motivos de seguridad, se remueve este Header
   * @link https://calcomsoftware.com/a-comprehensive-guide-to-x-powered-by-header/
   */
  expressApp.disable('x-powered-by');

  app.use(
    helmet({
      contentSecurityPolicy: false, // Solo APIs → no HTML → innecesario
      crossOriginEmbedderPolicy: false, // Evita problemas con algunos clientes

      // Evita sniffing de MIME types
      noSniff: true,

      // Protege contra ataques XSS reflejados en navegadores antiguos
      xssFilter: true, // (en Helmet moderno ya está incluido en helmet.xssFilter)

      // Evita que la app sea embebida en iframes → clickjacking
      frameguard: { action: 'deny' },

      // Deshabilita DNS prefetching
      dnsPrefetchControl: { allow: false },

      // Controla políticas de referrer
      referrerPolicy: { policy: 'no-referrer' },

      // Strict Transport Security (solo HTTPS)
      hsts: {
        maxAge: 31536000, // 1 año
        includeSubDomains: true,
        preload: true,
      },

      // Cross-Origin Resource Policy
      crossOriginResourcePolicy: { policy: 'same-origin' },

      // Cross-Origin Opener Policy (mitiga ataques de side-channel)
      crossOriginOpenerPolicy: { policy: 'same-origin' },
    }),
  );

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
