import { ProjectStatus } from '@prisma/client';
import { Type } from 'class-transformer';
import {
  ArrayMinSize,
  IsDateString,
  IsEnum,
  IsNumber,
  IsOptional,
  IsPhoneNumber,
  IsString,
  ValidateNested,
  MaxLength,
} from 'class-validator';

export enum ContractStatusDto {
  SIGNED = 'SIGNED',
  NOT_SIGNED = 'NOT_SIGNED',
  PENDING_SIGNATURE = 'PENDING_SIGNATURE',
}

export class ContractStageDto {
  @IsString()
  id: string;

  @IsString()
  @MaxLength(64)
  type: string;

  @Type(() => Number)
  @IsNumber()
  cost: number;

  @IsOptional()
  @IsDateString()
  startDate?: string;

  @IsOptional()
  @IsDateString()
  endDate?: string;
}

export class ProjectContractDto {
  @IsString()
  id: string;

  @IsString()
  @MaxLength(120)
  number: string;

  @IsString()
  @MaxLength(180)
  name: string;

  @Type(() => Number)
  @IsNumber()
  amount: number;

  @IsEnum(ContractStatusDto)
  status: ContractStatusDto;

  @ValidateNested({ each: true })
  @Type(() => ContractStageDto)
  @ArrayMinSize(1)
  stages: ContractStageDto[];
}

export class ProjectContactDto {
  @IsString()
  id: string;

  @IsString()
  @MaxLength(120)
  fullName: string;

  @IsPhoneNumber('RU')
  phone: string;

  @IsString()
  @MaxLength(120)
  position: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  telegram?: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  whatsapp?: string;
}

export class CreateProjectObjectDto {
  @IsString()
  @MaxLength(120)
  title: string;

  @IsOptional()
  @IsString()
  @MaxLength(240)
  address?: string;

  @IsOptional()
  @IsString()
  @MaxLength(64)
  projectNumber?: string;

  @IsOptional()
  @IsString()
  @MaxLength(120)
  chiefArchitectName?: string;

  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => ProjectContactDto)
  contacts?: ProjectContactDto[];

  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => ProjectContractDto)
  contracts?: ProjectContractDto[];

  @IsOptional()
  @IsString()
  @MaxLength(2000)
  description?: string;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  budget?: number;

  @IsOptional()
  @IsDateString()
  plannedStartAt?: string;

  @IsOptional()
  @IsDateString()
  plannedEndAt?: string;

  @IsOptional()
  @IsEnum(ProjectStatus)
  status?: ProjectStatus;
}
