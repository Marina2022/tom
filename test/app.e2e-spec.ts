import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from '../src/app.module';
import { AppService } from '../src/app.service';

describe('AppController (e2e)', () => {
  let app: INestApplication<App>;
  let appService: AppService;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();

    appService = app.get<AppService>(AppService);

    await app.init();
  });

  describe(' / GET ', () => {

    it('should return 403 if without api key', () => {
      return request(app.getHttpServer()).get('/?index=5').expect(403)
    });

    it('should return 403 if api key is invalid', () => {
      return request(app.getHttpServer()).get('/?index=5').set('x-authorization', '1234').expect(403);
    });

    it('should return data if with valid api key', () => {
      return request(app.getHttpServer())
        .get('/?index=5')
        .set('x-authorization', '123')
        .expect(200)
        .expect({
          data: '🌲',
          message: "hello"
        });
    });

    it('should return something if with valid api key', () => {
      return request(app.getHttpServer())
        .get('/?index=7')
        .set('x-authorization', '123')
        .expect(200)
        .expect((response) => {
          const list = appService.getEmojis();
          // const isIncluded = list.includes(response.body.data);
          // expect(isIncluded).toBeTruthy();

          expect(list).toContain(response.body.data)
        });
    });


  });

  afterEach(async () => {
    await app.close();
  });
});
