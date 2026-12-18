import { Controller, Get, Query, UseGuards, Headers } from '@nestjs/common';
import { AppService } from './app.service.js';
import { AuthGuard } from './common/auth/auth.guard.js';
import { IndexValidatorPipe } from './common/index-validator/index-validator.pipe';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @UseGuards(AuthGuard)
  @Get()
  getHello(
    @Headers() headers: any,
    @Query('index', IndexValidatorPipe) index: number,
  ): string {
    return this.appService.getHello(index);
  }
}
