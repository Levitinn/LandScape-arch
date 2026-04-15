import { Type } from 'class-transformer';
import { IsArray, ValidateNested } from 'class-validator';
import { ProjectContractDto } from './create-project-object.dto';

export class UpdateProjectObjectContractsDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ProjectContractDto)
  contracts: ProjectContractDto[];
}
