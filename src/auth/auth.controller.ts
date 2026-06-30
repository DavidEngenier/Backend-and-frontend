import { Body, Controller, Post, UseGuards,Get,Req } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { AuthGuard } from './guard/auth.guard';
import { Request } from 'express';
import { Roles } from './decorador/roles.decorator';
import { RolesGuard } from './guard/roles.guard';
import { Role } from 'src/enums/rol.enum';
import { Auth } from './decorador/auth.decorator';

interface RequestWithUser extends Request{
    user:{email:string;role:string;}
}

@Controller('auth')
export class AuthController {

    constructor(private readonly authService: AuthService) {}

   @Post('register')
    register(
        @Body()
        registerDto: RegisterDto){ 
        
        return this.authService.resgister(registerDto); 
    }
  
  
  
    @Post('login')
    login(
        @Body()
        logindto:LoginDto,
    )
    {
    return this.authService.login(logindto);}

@Get('profile')
@Auth(Role.ADMIN)

profile(
    @Req()
     req : RequestWithUser,
){
    return req.user;

}



}

