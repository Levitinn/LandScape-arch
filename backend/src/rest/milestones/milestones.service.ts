import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateMilestoneDto } from './dto/create-milestone.dto';
import { UpdateMilestoneDto } from './dto/update-milestone.dto';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class MilestonesService {
  constructor(private readonly prisma: PrismaService) {}

  create(createMilestoneDto: CreateMilestoneDto) {
    return this.prisma.milestone.create({
      data: {
        ...createMilestoneDto,
        dueAt: new Date(createMilestoneDto.dueAt),
      },
    });
  }

  findAll() {
    return this.prisma.milestone.findMany({ orderBy: { dueAt: 'asc' } });
  }

  async findOne(id: string) {
    const item = await this.prisma.milestone.findUnique({ where: { id } });
    if (!item) throw new NotFoundException('Milestone not found');
    return item;
  }

  async update(id: string, updateMilestoneDto: UpdateMilestoneDto) {
    await this.findOne(id);
    return this.prisma.milestone.update({
      where: { id },
      data: {
        ...updateMilestoneDto,
        dueAt: updateMilestoneDto.dueAt
          ? new Date(updateMilestoneDto.dueAt)
          : undefined,
      },
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.milestone.delete({ where: { id } });
  }
}
