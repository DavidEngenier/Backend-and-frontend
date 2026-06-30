import {ConflictException, Injectable, InternalServerErrorException, NotFoundException} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class UserService {

  constructor(private prismaService: PrismaService) {} 


async create(createUserDto: CreateUserDto) {
     try {    
        return await this.prismaService.user.create({
          data: createUserDto
        })
       } catch(error){
         if(error instanceof Prisma.PrismaClientKnownRequestError) {
          if(error.code === 'P2002') {
            throw new ConflictException(
              "User with this email already exists",
            );
       }
      }
    
      throw new InternalServerErrorException();
      }
  }

  async findonebyemail(email: string) {
    const emailfound = await this.prismaService.user.findUnique({
      where:  {
        email: email
      }
    })
    if (!emailfound) {
      throw new NotFoundException('User not found');
    }

    return emailfound;
  }

 /* APARTIR DE AQUI LOGICA MAYOR PARA ALGUN ADMINISTRADOR */
  
  findAll() {
    return this.prismaService.user.findMany()
  }

  async findOne(id: number) {
    const userfound = await this.prismaService.user.findUnique({
      where:  {
        id: id
      }
    })
    if (!userfound) {
      throw new NotFoundException('User not found');
    }

    return userfound;
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    const userupdate = await this.prismaService.user.update({
      where: {
        id: id
      }, 
      data: updateUserDto
    });

    if (!userupdate) {
      throw new NotFoundException('User not found');
    }

    return userupdate;
  }

  async remove(id: number) {
    const Userdelet =   await this.prismaService.user.delete({
      where: {
        id: id
      }
    })
    if (!Userdelet) {
      throw new NotFoundException('User not found');
    }
    return Userdelet;
  }
}
