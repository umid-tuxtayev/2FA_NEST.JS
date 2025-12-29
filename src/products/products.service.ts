import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { InjectModel } from '@nestjs/sequelize';
import { ProductModel } from './model/Product.model';

@Injectable()
export class ProductsService {
  constructor(@InjectModel(ProductModel) private readonly productModel: typeof ProductModel) { }
  async create(createProductDto: CreateProductDto) {
    await this.productModel.create({ ...createProductDto })
    return { message: 'Product create successfully', status: 201 };
  }

  async findAll() {
    let products = await this.productModel.findAll();
    return { products, status: 200 };
  }

  async findOne(id: number) {
    let product = await this.productModel.findByPk(id);
    if (!product) throw new NotFoundException('Product not found !')
    return { product, status: 200 };
  }

  async update(id: number, updateProductDto: UpdateProductDto) {
    let product = await this.productModel.findByPk(id);
    if (!product) throw new NotFoundException('Product not found !')
    await this.productModel.update(updateProductDto, { where: { id } })
    return { message: 'Product update successfully', status: 200 };
  }

  async remove(id: number) {
    let product = await this.productModel.findByPk(id);
    if (!product) throw new NotFoundException('Product not found !')
    await this.productModel.destroy({ where: { id } })
    return { message: 'Product delete successfully', status: 200 };
  }
}
