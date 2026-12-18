import { Injectable, NestMiddleware } from '@nestjs/common';
import {Request, Response} from 'express';

@Injectable()
export class LoggerMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: () => void) {
    //console.log(`request came to ${req.method} ${req.originalUrl}`);
    next();
  }
}
