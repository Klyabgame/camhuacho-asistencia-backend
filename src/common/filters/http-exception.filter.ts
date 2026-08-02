import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';
import {
  DomainConflictException,
  DomainException,
  EntityNotFoundException,
  InvalidDomainAttributeException,
} from '../domain/domain-exception.base';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  private readonly logger = new Logger(AllExceptionsFilter.name);

  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'Internal Server Error';
    let errors: string[] | object | undefined = undefined;

    if (exception instanceof HttpException) {
      status = exception.getStatus();
      const res = exception.getResponse();

      if (typeof res === 'object' && res !== null) {
        const resObj = res as Record<string, any>;
        message = resObj.message
          ? Array.isArray(resObj.message)
            ? resObj.message.join(', ')
            : resObj.message
          : exception.message;

        if (Array.isArray(resObj.message)) {
          errors = resObj.message;
        }
      } else {
        message = String(res);
      }
    } else if (exception instanceof DomainException) {
      if (exception instanceof EntityNotFoundException) {
        status = HttpStatus.NOT_FOUND;
      } else if (exception instanceof DomainConflictException) {
        status = HttpStatus.CONFLICT;
      } else if (exception instanceof InvalidDomainAttributeException) {
        status = HttpStatus.BAD_REQUEST;
      } else {
        status = HttpStatus.UNPROCESSABLE_ENTITY;
      }
      message = exception.message;
    } else if (exception instanceof Error) {
      message = exception.message;
      this.logger.error(`Unhandled Exception: ${exception.message}`, exception.stack);
    }

    const responseBody = {
      success: false,
      statusCode: status,
      message,
      ...(errors && { errors }),
      path: request.url,
      timestamp: new Date().toISOString(),
    };

    response.status(status).json(responseBody);
  }
}
