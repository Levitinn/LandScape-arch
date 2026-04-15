import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateAttachmentDto } from './dto/create-attachment.dto';
import { UpdateAttachmentDto } from './dto/update-attachment.dto';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class AttachmentsService {
  constructor(private readonly prisma: PrismaService) {}

  create(createAttachmentDto: CreateAttachmentDto) {
    return this.prisma.attachment.create({ data: createAttachmentDto });
  }

  findAll() {
    return this.prisma.attachment.findMany({ orderBy: { createdAt: 'desc' } });
  }

  async findOne(id: string) {
    const item = await this.prisma.attachment.findUnique({ where: { id } });
    if (!item) throw new NotFoundException('Attachment not found');
    return item;
  }

  async update(id: string, updateAttachmentDto: UpdateAttachmentDto) {
    await this.findOne(id);
    return this.prisma.attachment.update({
      where: { id },
      data: updateAttachmentDto,
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.attachment.delete({ where: { id } });
  }
}
