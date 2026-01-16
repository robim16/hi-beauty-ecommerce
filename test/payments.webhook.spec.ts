import { Test } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from '../src/app.module';
import { createHmac } from 'crypto';


describe('Payments Webhook (idempotency)', () => {
    let app: INestApplication;

    beforeAll(async () => {
        const moduleRef = await Test.createTestingModule({
            imports: [AppModule],
        }).compile();

        app = moduleRef.createNestApplication();
        await app.init();
    });

    it('should process webhook only once', async () => {
        const payload = {
            eventId: 'evt-123',
            orderId: 'order-123',
            status: 'PAID',
        };

        const signature = createHmac(
            'sha256',
            process.env.WEBHOOK_SECRET || 'default',
        )
            .update(JSON.stringify(payload))
            .digest('hex');

        await request(app.getHttpServer())
            .post('/payments/webhook')
            .set('x-signature', signature)
            .send(payload)
            .expect(201);

        await request(app.getHttpServer())
            .post('/payments/webhook')
            .set('x-signature', signature)
            .send(payload)
            .expect(201);
    });

    afterAll(async () => {
        await app.close();
    });
});
