import { PartialType } from '@nestjs/mapped-types';
import { CreateProjectObjectDto } from './create-project-object.dto';

export class UpdateProjectObjectDto extends PartialType(
  CreateProjectObjectDto,
) {}
