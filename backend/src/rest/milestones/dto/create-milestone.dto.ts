import { IsBoolean, IsDateString, IsOptional, IsString } from 'class-validator';

export class CreateMilestoneDto {
  @IsString()
  title: string;

  @IsDateString()
  dueAt: string;

  @IsString()
  projectObjectId: string;

  @IsOptional()
  @IsBoolean()
  completed?: boolean;
}
