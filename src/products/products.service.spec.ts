import { NotFoundException } from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

describe('ProductsService', () => {
  let service: ProductsService;
  let productModel: {
    create: jest.Mock;
    findAll: jest.Mock;
    findByPk: jest.Mock;
    update: jest.Mock;
    destroy: jest.Mock;
  };

  beforeEach(() => {
    productModel = {
      create: jest.fn(),
      findAll: jest.fn(),
      findByPk: jest.fn(),
      update: jest.fn(),
      destroy: jest.fn(),
    };

    service = new ProductsService(productModel as any);
  });

  it('create: should create product and return 201 message', async () => {
    const dto: CreateProductDto = { name: 'Phone', price: 1000 };
    productModel.create.mockResolvedValue(dto);

    const result = await service.create(dto);

    expect(productModel.create).toHaveBeenCalledWith(dto);
    expect(result).toEqual({
      message: 'Product create successfully',
      status: 201,
    });
  });

  it('findAll: should return products', async () => {
    const products = [{ id: 1, name: 'Phone', price: 1000 }];
    productModel.findAll.mockResolvedValue(products);

    const result = await service.findAll();

    expect(productModel.findAll).toHaveBeenCalledTimes(1);
    expect(result).toEqual({ products, status: 200 });
  });

  it('findOne: should return product when found', async () => {
    const product = { id: 1, name: 'Phone', price: 1000 };
    productModel.findByPk.mockResolvedValue(product);

    const result = await service.findOne(1);

    expect(productModel.findByPk).toHaveBeenCalledWith(1);
    expect(result).toEqual({ product, status: 200 });
  });

  it('findOne: should throw NotFoundException when product does not exist', async () => {
    productModel.findByPk.mockResolvedValue(null);

    await expect(service.findOne(99)).rejects.toThrow(NotFoundException);
  });

  it('update: should update and return success response', async () => {
    const dto: UpdateProductDto = { name: 'Laptop' };
    productModel.findByPk.mockResolvedValue({ id: 1, name: 'Phone', price: 1000 });
    productModel.update.mockResolvedValue([1]);

    const result = await service.update(1, dto);

    expect(productModel.findByPk).toHaveBeenCalledWith(1);
    expect(productModel.update).toHaveBeenCalledWith(dto, { where: { id: 1 } });
    expect(result).toEqual({
      message: 'Product update successfully',
      status: 200,
    });
  });

  it('update: should throw NotFoundException when product does not exist', async () => {
    productModel.findByPk.mockResolvedValue(null);

    await expect(service.update(77, { name: 'Laptop' })).rejects.toThrow(
      NotFoundException,
    );
    expect(productModel.update).not.toHaveBeenCalled();
  });

  it('remove: should delete and return success response', async () => {
    productModel.findByPk.mockResolvedValue({ id: 1, name: 'Phone', price: 1000 });
    productModel.destroy.mockResolvedValue(1);

    const result = await service.remove(1);

    expect(productModel.findByPk).toHaveBeenCalledWith(1);
    expect(productModel.destroy).toHaveBeenCalledWith({ where: { id: 1 } });
    expect(result).toEqual({
      message: 'Product delete successfully',
      status: 200,
    });
  });

  it('remove: should throw NotFoundException when product does not exist', async () => {
    productModel.findByPk.mockResolvedValue(null);

    await expect(service.remove(55)).rejects.toThrow(NotFoundException);
    expect(productModel.destroy).not.toHaveBeenCalled();
  });
});
