# Ecommerce Hi BEAUTY

## Requisitos
- Docker
- Docker Compose
- Localstack
- Node

## PASOS PARA EJECUTAR LA APLICACIÓN

1 Crear un archivo .env en la raíz del proyecto con el siguiente contenido: 

NODE_ENV=development
PORT=3000

MONGO_URI=mongodb://mongo:27017/ecommerce

JWT_SECRET=your-secret
JWT_EXPIRES_IN=1h

AWS_REGION=us-east-1
AWS_S3_BUCKET=your-bucket
AWS_ACCESS_KEY_ID=test
AWS_SECRET_ACCESS_KEY=test
AWS_S3_ENDPOINT=http://localhost:4566

WEBHOOK_SECRET=payment_secret
EMAIL_FROM=your-email


2 Levantar el proyecto: docker-compose up --build

3 Seed inicial de usuarios y productos: docker-compose exec api npx ts-node src/database/seed.ts


## Usuarios de prueba

email: admin@test.com clave: Admin123!

email: user@test.com clave: User123!

swagger: http://localhost:3000/docs


## Endpoints 

### Auth
POST /auth/register  
POST /auth/login  

### Orders
POST /orders  
POST /orders/:id/pay  

### Payments
POST /payments/webhook  

## Webhook
Header:
x-signature: HMAC_SHA256(body, WEBHOOK_SECRET)

## Swagger
http://localhost:3000/docs
