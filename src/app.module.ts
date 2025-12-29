import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { SequelizeModule } from '@nestjs/sequelize';
import { AuthModule } from './auth/auth.module';
import { UserModel } from './auth/model/User.model';
import { ProductsModule } from './products/products.module';
import { ProductModel } from './products/model/Product.model';


@Module({
  imports: [
    ConfigModule.forRoot({ envFilePath: ".env", isGlobal: true }),
    SequelizeModule.forRoot({
      dialect: 'postgres',
      username: process.env.DB_USER,
      host: process.env.DB_HOST,
      port: process.env.DB_PORT ? Number(process.env.DB_PORT,) : 5432,
      password: process.env.DB_PASS,
      database: process.env.DB_NAME,
      models: [UserModel, ProductModel],
      autoLoadModels: true,
      logging: false,
      synchronize: true
    }),
    AuthModule,
    ProductsModule
  ],
  controllers: [],
  providers: [],
})
export class AppModule { }
