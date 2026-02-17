import { ProductsController } from './products.controller';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

describe('ProductsController', () => {
  let controller: ProductsController;
  let productsService: {
    create: jest.Mock;
    findAll: jest.Mock;
    findOne: jest.Mock;
    update: jest.Mock;
    remove: jest.Mock;
  };

  beforeEach(() => {
    productsService = {
      create: jest.fn(),
      findAll: jest.fn(),
      findOne: jest.fn(),
      update: jest.fn(),
      remove: jest.fn(),
    };

    controller = new ProductsController(productsService as unknown as ProductsService);
    jest.spyOn(console, 'log').mockImplementation(() => undefined);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('create: should call service.create with dto', async () => {
    const dto: CreateProductDto = { name: 'Phone', price: 1000 };
    const response = { message: 'Product create successfully', status: 201 };
    productsService.create.mockResolvedValue(response);

    const result = await controller.create(dto);

    expect(productsService.create).toHaveBeenCalledWith(dto);
    expect(result).toEqual(response);
  });

  it('findAll: should call service.findAll', async () => {
    const response = { products: [], status: 200 };
    productsService.findAll.mockResolvedValue(response);

    const result = await controller.findAll();

    expect(productsService.findAll).toHaveBeenCalledTimes(1);
    expect(result).toEqual(response);
  });

  it('findOne: should convert id to number and call service.findOne', async () => {
    const response = { product: { id: 1 }, status: 200 };
    productsService.findOne.mockResolvedValue(response);

    const result = await controller.findOne('1');

    expect(productsService.findOne).toHaveBeenCalledWith(1);
    expect(result).toEqual(response);
  });

  it('update: should convert id to number and call service.update', async () => {
    const dto: UpdateProductDto = { price: 1200 };
    const response = { message: 'Product update successfully', status: 200 };
    productsService.update.mockResolvedValue(response);

    const result = await controller.update('2', dto);

    expect(productsService.update).toHaveBeenCalledWith(2, dto);
    expect(result).toEqual(response);
  });

  it('remove: should convert id to number and call service.remove', async () => {
    const response = { message: 'Product delete successfully', status: 200 };
    productsService.remove.mockResolvedValue(response);

    const result = await controller.remove('3');

    expect(productsService.remove).toHaveBeenCalledWith(3);
    expect(result).toEqual(response);
  });
});
