import { Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { setupSwagger } from './config/swagger.config';

async function bootstrap() {
  const logger = new Logger('Bootstrap');
  const app = await NestFactory.create(AppModule);

  const configService = app.get(ConfigService);
  const port = configService.get<number>('PORT', 3000);
  const apiPrefix = configService.get<string>('API_PREFIX', 'api/v1');
  const swaggerPath = configService.get<string>('SWAGGER_PATH', 'api/docs');

  // Set global prefix for REST API endpoints
  app.setGlobalPrefix(apiPrefix);

  // Enable CORS for frontend applications
  app.enableCors();

  // Configure Swagger documentation UI
  setupSwagger(app, swaggerPath);

  await app.listen(port);

  logger.log(`==========================================================`);
  logger.log(`🚀 Server is running at: http://localhost:${port}/${apiPrefix}`);
  logger.log(`📚 Swagger Docs available at: http://localhost:${port}/${swaggerPath}`);
  logger.log(`==========================================================`);
}

bootstrap();
