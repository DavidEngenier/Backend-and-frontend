import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from '../decorador/roles.decorator';
import { Role } from 'src/enums/rol.enum';


@Injectable()
export class RolesGuard implements CanActivate {
  constructor (private readonly reflector:Reflector) {}

  canActivate( context: ExecutionContext): boolean  {
     const requiredRoles = this.reflector.getAllAndOverride<Role>(ROLES_KEY,[
context.getHandler(),
context.getClass(),
     ]);

     

     if(!requiredRoles){
      return true;
     }
     
     const{user} = context.switchToHttp().getRequest();
      return user.role === requiredRoles;
  }
}
