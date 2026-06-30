import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import { UserService } from 'src/user/user.service';
import { RegisterDto } from './dto/register.dto';
import * as bcryptjs from 'bcryptjs';
import { LoginDto } from './dto/login.dto';
import {JwtService} from '@nestjs/jwt';



@Injectable()
export class AuthService {
    constructor(private readonly userService: UserService,
        private readonly jwtService:JwtService
    ) {}

    async resgister({name,email,password}: RegisterDto){
         
        return await this.userService.create({name,
            email,
            password:await bcryptjs.hash(password, 10),
        });
    }

   async login({email, password}:LoginDto){

    const user = await this.userService.findonebyemail(email);
    if(!user){
        throw new UnauthorizedException ('email or password is wrong');
    }
    
    const isPasswordValid = await bcryptjs.compare(password, user.password);

    if(!isPasswordValid){
        throw new UnauthorizedException ('email or password is wrong');
    }

    const payload = { email: user.email, role: user.role}

    const token = await this.jwtService.signAsync(payload)

    return {
        token, email
    };
        
    }
}
