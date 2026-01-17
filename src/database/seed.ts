import { connect, model } from 'mongoose';
import * as bcrypt from 'bcrypt';
import * as dotenv from 'dotenv';

import { User, UserRole, UserSchema } from '../users/schemas/user.schema';
import {
  Product,
  ProductSchema,
} from '../products/schemas/product.schema';

dotenv.config();

async function seed() {
  try {
    console.log('Iniciando el seed de la base de datos...');

    await connect(process.env.MONGO_URI as string);

    const UserModel = model<User>('User', UserSchema);
    const ProductModel = model<Product>('Product', ProductSchema);

   

    const adminEmail = 'admin@test.com';
    const userEmail = 'user@test.com';

    const adminExists = await UserModel.findOne({ email: adminEmail });
    const userExists = await UserModel.findOne({ email: userEmail });

    if (!adminExists) {
      await UserModel.create({
        email: adminEmail,
        password: await bcrypt.hash('Admin123!', 10),
        role: UserRole.ADMIN,
        isActive: true,
      });
      console.log('Usuario administrador creado');
    } else {
      console.log('El usuario administrador ya existe');
    }

    if (!userExists) {
      await UserModel.create({
        email: userEmail,
        password: await bcrypt.hash('User123!', 10),
        role: UserRole.USER,
        isActive: true,
      });
      console.log('Usuario normal creado');
    } else {
      console.log('El usuario normal ya existe');
    }

   

    const products = [
      {
        name: 'Crema facial hidratante',
        description: 'Crema para todo tipo de piel',
        price: 25,
        currency: 'USD',
        stock: 50,
        category: 'Skincare',
        isActive: true,
      },
      {
        name: 'Serum vitamina C',
        description: 'Ilumina y rejuvenece la piel',
        price: 30,
        currency: 'USD',
        stock: 30,
        category: 'Skincare',
        isActive: true,
      },
      {
        name: 'Labial matte rojo',
        description: 'Larga duración',
        price: 15,
        currency: 'USD',
        stock: 100,
        category: 'Makeup',
        isActive: true,
      },
    ];

    for (const product of products) {
      const exists = await ProductModel.findOne({ name: product.name });

      if (!exists) {
        await ProductModel.create(product);
        console.log(`Producto creado: ${product.name}`);
      } else {
        console.log(`Producto ya existe: ${product.name}`);
      }
    }

    console.log('Seed completado exitosamente');
    process.exit(0);
  } catch (error) {
    console.error('Error al ejecutar el seed:', error);
    process.exit(1);
  }
}

seed();
