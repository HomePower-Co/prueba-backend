import { ArgumentsHost, Catch, ExceptionFilter, HttpException, HttpStatus } from '@nestjs/common';
import { Request, Response } from 'express';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message: string | string[] = 'Internal server error';
    let error: string | undefined = undefined;
    let errors: unknown = undefined;

    if (exception instanceof HttpException) {
      status = exception.getStatus();
      const res = exception.getResponse();
      if (typeof res === 'string') {
        message = res;
      } else if (typeof res === 'object' && res) {
        const r: any = res;
        // Nest/ValidationPipe usually sets: { statusCode, message, error }
        message = r.message ?? message;
        error = r.error ?? error;
        // Attach raw response for debugging of validation errors if present
        if (Array.isArray(r.message)) {
          errors = r.message;
        }
      }
    } else if (exception && typeof exception === 'object') {
      // Attempt to extract message from generic Error
      const anyErr: any = exception as any;
      if (anyErr?.message) {
        message = anyErr.message;
      }
    }

    response.status(status).json({
      statusCode: status,
      message,
      error,
      errors,
      path: request.url,
      timestamp: new Date().toISOString(),
    });
  }
}
