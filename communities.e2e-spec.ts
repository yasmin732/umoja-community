import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request = require('supertest');
import { AppModule } from '../src/app.module';

describe('Communities API (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.setGlobalPrefix('api');
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('POST /api/communities creates a community (201)', async () => {
    const response = await request(app.getHttpServer())
      .post('/api/communities')
      .send({
        name: 'Dadaab Developers',
        description: 'A community for people learning software development.',
        type: 'professional',
      })
      .expect(201);

    expect(response.body.id).toBeDefined();
    expect(response.body.name).toBe('Dadaab Developers');
    expect(response.body.createdAt).toBeDefined();
  });

  it('GET /api/communities lists communities and supports search', async () => {
    await request(app.getHttpServer())
      .post('/api/communities')
      .send({
        name: 'Nairobi Readers',
        description: 'People who enjoy reading.',
        type: 'social',
      })
      .expect(201);

    const response = await request(app.getHttpServer())
      .get('/api/communities?search=NAIROBI')
      .expect(200);

    expect(response.body).toHaveLength(1);
    expect(response.body[0].name).toBe('Nairobi Readers');
  });

  it('GET /api/communities/:id returns 404 when missing', async () => {
    await request(app.getHttpServer())
      .get('/api/communities/not-a-real-id')
      .expect(404);
  });
});