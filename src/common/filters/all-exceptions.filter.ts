import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { AppException } from '../exceptions/app.exception';
import {
  ErrorResponse,
  AppExceptionResponse,
  HttpExceptionResponse,
} from '../interfaces/error-response.interface';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  private readonly logger = new Logger(AllExceptionsFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message: string | string[] = 'Error interno del servidor';
    let code: string | undefined;

    // Si es una excepción de nuestra app, la formateamos
    if (exception instanceof AppException) {
      status = exception.getStatus();
      const exceptionResponse = exception.getResponse() as AppExceptionResponse;
      message = exceptionResponse.message;
      code = exceptionResponse.code;
    }
    // Si es una excepción HTTP de NestJS (validaciones, etc)
    else if (exception instanceof HttpException) {
      status = exception.getStatus();
      const exceptionResponse = exception.getResponse();
      if (typeof exceptionResponse === 'object' && exceptionResponse !== null) {
        const httpResponse = exceptionResponse as HttpExceptionResponse;
        message = httpResponse.message || exception.message;
      } else {
        message = exception.message;
      }
    }
    // Cualquier otro error NO manejado → 500 + mensaje genérico (NO exponer detalles)
    else {
      status = HttpStatus.INTERNAL_SERVER_ERROR;
      message = 'Error interno del servidor';
      code = 'INTERNAL_SERVER_ERROR';
    }

    const errorResponse: ErrorResponse = {
      statusCode: status,
      timestamp: new Date().toISOString(),
      path: request.url,
      method: request.method,
      message,
      ...(code && { code }),
    };

    // Log de TODOS los errores (manejados y no manejados)
    if (
      exception instanceof AppException ||
      exception instanceof HttpException
    ) {
      // Errores manejados: log de nivel WARN
      this.logger.warn(
        `[${status}] ${request.method} ${request.url} - ${String(message)}`,
      );
    } else {
      // Errores NO manejados: log de nivel ERROR con stack trace completo
      this.logger.error(
        `[500] ${request.method} ${request.url} - Error no manejado:`,
        exception instanceof Error ? exception.stack : exception,
      );
    }

    response.status(status).json(errorResponse);
  }
}
