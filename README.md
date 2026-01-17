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


## curl completos:

curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@test.com",
    "password": "Admin123!"
  }'


curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer JWT_TOKEN_AQUI" \
  -d '{
    "email": "customer@test.com",
    "password": "Customer123!",
    "role": "CUSTOMER"
  }'


curl -X POST http://localhost:3000/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer JWT_TOKEN_AQUI" \
  -d '{
    "name": "Laptop Gamer",
    "description": "RTX 4060 - 16GB RAM",
    "price": 1500,
    "stock": 10
  }'



curl -X GET http://localhost:3000/products


curl -X POST http://localhost:3000/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer JWT_TOKEN_AQUI" \
  -d '{
    "items": [
      {
        "productId": "PRODUCT_ID_AQUI",
        "quantity": 2
      }
    ]
  }'


curl -X POST http://localhost:3000/orders/ORDER_ID_AQUI/pay \
  -H "Authorization: Bearer JWT_TOKEN_AQUI"


curl -X POST http://localhost:3000/payments/webhook \
  -H "Content-Type: application/json" \
  -d '{
    "orderId": "ORDER_ID_AQUI",
    "status": "PAID",
    "transactionId": "TX-123456"
  }'


curl -X GET http://localhost:3000/orders/my-orders \
  -H "Authorization: Bearer JWT_TOKEN_AQUI"


curl -X GET http://localhost:3000/orders/my-orders \
  -H "Authorization: Bearer JWT_TOKEN_AQUI"
