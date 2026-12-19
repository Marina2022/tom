import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { AuthGuard } from './common/auth/auth.guard.js';
import { BrowserInterceptor } from './common/browser/browser.interceptor';
import { TransformResponseInterceptor } from './common/transform-response/transform-response.interceptor';
import { AllExceptionsFilter } from './common/all-exceptions/all-exceptions.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // app.useGlobalGuards(new AuthGuard());
  // app.useGlobalInterceptors(
  //   new BrowserInterceptor(),
  //   new TransformResponseInterceptor(),
  // );
  // app.useGlobalFilters(new AllExceptionsFilter());

  const host = '0.0.0.0'
  await app.listen(process.env.PORT ?? 3000, host);
}
bootstrap();
