import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  
  app.enableCors({
    origin:'http://localhost:3000',
    credentials: true,
    methods:['GET','POST','PUT','DELETE','PATCH','OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    
  })

  //const PORT = 4000;
  await app.listen(3001);
  console.log(`Server running on http://localhost:3001 `);
}
bootstrap();
