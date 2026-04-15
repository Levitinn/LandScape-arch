import { Type } from 'class-transformer';
import { IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateMaterialCostDto {
  @IsString()
  itemName: string;

  @Type(() => Number)
  @IsNumber()
  quantity: number;

  @Type(() => Number)
  @IsNumber()
  unitPrice: number;

  @IsString()
  projectObjectId: string;

  @IsOptional()
  @IsString()
  supplier?: string;
}
