import { Type } from 'class-transformer';
import { IsArray, ValidateNested } from 'class-validator';
import { ProjectContactDto } from './create-project-object.dto';

export class UpdateProjectObjectContactsDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ProjectContactDto)
  contacts: ProjectContactDto[];
}
