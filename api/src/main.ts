import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { TodasExpecionesFiltro } from '@interfaces/filters/httpFiltroExpeciones';
import { RespuestasInterceptor } from '@interfaces/filters/httpRespuestas';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  /* VALIDACIONES GLOBALES */

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  /* RESPUESTAS GLOBALES Y EXPECIONES  */

  app.useGlobalFilters(new TodasExpecionesFiltro());
  app.useGlobalInterceptors(new RespuestasInterceptor());
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
