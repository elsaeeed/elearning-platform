import { PartialType } from '@nestjs/mapped-types';
import { signupDTO } from './create-auth.dto';

export class UpdateAuthDto extends PartialType(signupDTO) {}
