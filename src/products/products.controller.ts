import { Controller, Get, Post, Body, Patch, Param, Delete, HttpCode, Put, UseGuards } from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { AuthGuard } from 'src/auth/auth.guard';
import { log } from 'console';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @UseGuards(AuthGuard)
  @HttpCode(201)
  @Post('create')
  create(@Body() createProductDto: CreateProductDto) {
    console.log(createProductDto);
    
    return this.productsService.create(createProductDto);
  }

  @UseGuards(AuthGuard)
  @HttpCode(200)
  @Get('all')
  findAll() {
    return this.productsService.findAll();
  }

  @UseGuards(AuthGuard)
  @HttpCode(200)
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.productsService.findOne(+id);
  }

  @UseGuards(AuthGuard)
  @HttpCode(200)
  @Put('update/:id')
  update(@Param('id') id: string, @Body() updateProductDto: UpdateProductDto) {
    return this.productsService.update(+id, updateProductDto);
  }

  @UseGuards(AuthGuard)
  @HttpCode(200)
  @Delete('delete/:id')
  remove(@Param('id') id: string) {
    return this.productsService.remove(+id);
  }
}
