import { AuthGuard } from './auth.guard';
import { ExecutionContext } from '@nestjs/common';
import { createMock } from '@golevelup/ts-jest';

describe('AuthGuard', () => {

  const authGuard = new AuthGuard();

  it('should be defined', () => {
    expect(authGuard).toBeDefined();
  });

  it('should return true if header is 123', async () => {
    const mockContext = createMock<ExecutionContext>({
      switchToHttp: () => ({
        getRequest: () => ({
          headers: {
            'x-authorization': '123',
          },
          header: ()=> '123'
        }),
      }),
    });
    expect(authGuard.canActivate(mockContext)).toBe(true);
  })

  it('should return false if header is not 123', async () => {
    const mockContext = createMock<ExecutionContext>({
      switchToHttp: () => ({
        getRequest: () => ({
          headers: {
            'x-authorization': '1234',
          },
        }),
      }),
    });
    expect(authGuard.canActivate(mockContext)).toBe(false);
  });

  // ваще этот тест тоже подпадает под условие не равно 123, надо ли его проводить?
  it('should return false if there is now x-authorization header', async () => {
    const mockContext = createMock<ExecutionContext>({
      switchToHttp: () => ({
        getRequest: () => ({
          headers: {
            'x-authorization': undefined,
          },
        }),
      }),
    });
    expect(authGuard.canActivate(mockContext)).toBe(false);
  });

});
