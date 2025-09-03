import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';

describe('AppController (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  const nuevoNotebook = {
    id: 1,
    title: 'Lenovo',
    content: 'no arranca',
  };

  // test del controlador GET
  it('/ (GET)', () => {
    return request(app.getHttpServer())
      .get('/notebooks')
      .expect(200)
      .expect([nuevoNotebook]);
  });

  // test del controlador POST
  it('/ (POST)', () => {
    /* const nuevoNotebook = {
      id: 1,
      title: 'Lenovo',
      content: 'no arranca',
    }; */

    return request(app.getHttpServer())
      .post('/notebooks')
      .send(nuevoNotebook)
      .expect(201)
      .expect(nuevoNotebook);
  });
});
