import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Observable } from 'rxjs';

@Injectable()
export class AuthGuard implements CanActivate {
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {

    //throw new Error('Error thrown in auth guard');

    const req = context.switchToHttp().getRequest();
    const apiHeader = req.headers['x-authorization'];

    if (!apiHeader) return false;

    if (apiHeader === '123') {
      return true;
    } else {
      return false;
    }
  }
}
