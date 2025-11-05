import { HttpException, HttpStatus } from '@nestjs/common';

/**
 * Excepción base de la aplicación
 * Todas las excepciones de negocio deben extender de esta clase
 */
export class AppException extends HttpException {
  constructor(
    message: string,
    statusCode: HttpStatus = HttpStatus.INTERNAL_SERVER_ERROR,
    public readonly code?: string,
  ) {
    super({ message, code }, statusCode);
  }
}
