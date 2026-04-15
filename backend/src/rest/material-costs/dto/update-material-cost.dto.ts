import { PartialType } from '@nestjs/mapped-types';
import { CreateMaterialCostDto } from './create-material-cost.dto';

export class UpdateMaterialCostDto extends PartialType(CreateMaterialCostDto) {}
