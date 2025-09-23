import { DocumentBuilder } from '@nestjs/swagger';

export default new DocumentBuilder()
  .setTitle('Possify API')
  .setDescription('Backend para sistema POS')
  .setVersion('1.0')
  .build();
