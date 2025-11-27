import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  const configService = app.get(ConfigService);
  const port = configService.get<number>('PORT') || 3001;

  // Enable CORS - dynamically configured via environment variables
  const corsOrigin = configService.get<string>('CORS_ORIGIN');
  
  app.enableCors({
    origin: corsOrigin === '*' 
      ? true  // Allow all origins (only for development!)
      : corsOrigin 
        ? corsOrigin.split(',').map(origin => origin.trim())  // Support multiple origins
        : ['http://localhost:3000'],  // Default fallback
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  });

  // Enable global validation
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
    }),
  );

  await app.listen(port);
  console.log(`🚀 Application is running on: http://localhost:${port}`);
}
bootstrap();
