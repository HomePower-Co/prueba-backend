import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable()
export class RespuestasInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      map((data) => {
        const ctx = context.switchToHttp();
        const res = ctx.getResponse();
        const status = res.statusCode;

        return {
          status,
          body: data ?? null,
          error: false,
          message:
            status === 201
              ? 'Elemento creado correctamente'
              : null,
        };
      }),
    );
  }
}
