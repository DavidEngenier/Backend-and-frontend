import { ConflictException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class ProductsService {

    constructor(private prismaService: PrismaService) {} 


  async create(createProductDto: CreateProductDto) {
   try {    
    return await this.prismaService.product.create({
      data: createProductDto
    })
   } catch(error){
     if(error instanceof Prisma.PrismaClientKnownRequestError) {
      if(error.code === 'P2002') {
        throw new ConflictException(
          "Product with this name already exists",
        );
   }
  }

  throw new InternalServerErrorException();
  }
   
  }

  findAll() {
    return this.prismaService.product.findMany();
  }

 async findOne(id: number) {
    const productfound = await this.prismaService.product.findUnique({
      where:  {
        id: id
      }
    })
    if (!productfound) {
      throw new NotFoundException('Product not found');
    }

    return productfound;
  }

  async update(id: number, updateProductDto: UpdateProductDto) {
    const productupdated = await this.prismaService.product.update({
      where: {
        id: id
      },
      data: updateProductDto
    })
    if (!productupdated) {
      throw new NotFoundException('Product not found');
    }
    return productupdated;
  }

  async remove(id: number) {
  const productdelet =   await this.prismaService.product.delete({
      where: {
        id: id
      }
    })
    if (!productdelet) {
      throw new NotFoundException('Product not found');
    }
    return productdelet;
  }
}