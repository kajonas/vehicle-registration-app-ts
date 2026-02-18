import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { AppModule } from '../src/app.module';

describe('VehicleRegBackend (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule]
    }).compile();

    app = moduleRef.createNestApplication();
    app.setGlobalPrefix('api');   // ← Add this line
    console.log(process.env.DATABASE_HOST);
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('/api/health (GET)', async () => {
    const res = await request(app.getHttpServer()).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
  });

  it('/api/vehicles (POST + GET)', async () => {
    const createPayload = {
      vin: '1HGCM82633A004352',
      make: 'Honda',
      model: 'Accord',
      year: 2020,
      active: true
    };

    const createRes = await request(app.getHttpServer())
      .post('/api/vehicles')
      .send(createPayload);

    expect(createRes.status).toBe(201);
    expect(createRes.body.id).toBeDefined();

    const listRes = await request(app.getHttpServer()).get('/api/vehicles');
    expect(listRes.status).toBe(200);
    expect(Array.isArray(listRes.body)).toBe(true);
    expect(listRes.body.length).toBeGreaterThan(0);
  });
});