import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
} from '@nestjs/common';

@Catch()
export class TodasExpecionesFiltro implements ExceptionFilter {
  catch(exception: any, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const res = ctx.getResponse();

    let estado = HttpStatus.INTERNAL_SERVER_ERROR;
    let mensaje: any = 'Error interno del servidor';

    if (exception instanceof HttpException) {
      estado = exception.getStatus();
      mensaje = exception.getResponse();
    }

    console.log(exception)

    res.status(estado).json({
      status: estado,
      body: null,
      error: true,
      message: mensaje.message,
    });
  }
}
