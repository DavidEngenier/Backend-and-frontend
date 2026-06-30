import{IsEmail, IsNotEmpty, IsString, MinLength} from 'class-validator';
import { Transform } from 'class-transformer';


export class RegisterDto {
    
    @IsEmail()
    email!: string;

    @Transform(({ value }) => value.trim()) 
    @IsString()
    name!:string;
    
    @IsNotEmpty()
    @MinLength(6)
    password!: string;
    
   
}