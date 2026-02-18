import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { WinstonModule } from 'nest-winston';
import { winstonConfig } from './common/logging/winston-logger-config';
import { DataSource } from 'typeorm';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    logger: WinstonModule.createLogger(winstonConfig)
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true
    })
  );

  // Set the web root context
  app.setGlobalPrefix('api');

  const dataSource = app.get(DataSource);
  console.log('ENV PATH:', process.cwd());
  console.log('DataSource initialized:', dataSource.isInitialized);
  console.log('DB options:', dataSource.options);
  console.log('DB HOST:', process.env.DB_HOST);

  const port = process.env.PORT || 3000;
  await app.listen(port);
}
bootstrap();