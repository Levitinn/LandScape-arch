import { IsInt, IsString } from 'class-validator';

export class CreateAttachmentDto {
  @IsString()
  fileName: string;

  @IsString()
  originalName: string;

  @IsString()
  mimeType: string;

  @IsInt()
  sizeBytes: number;

  @IsString()
  projectObjectId: string;
}
