import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateMaterialCostDto } from './dto/create-material-cost.dto';
import { UpdateMaterialCostDto } from './dto/update-material-cost.dto';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class MaterialCostsService {
  constructor(private readonly prisma: PrismaService) {}

  create(createMaterialCostDto: CreateMaterialCostDto) {
    return this.prisma.materialCost.create({ data: createMaterialCostDto });
  }

  findAll() {
    return this.prisma.materialCost.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    const item = await this.prisma.materialCost.findUnique({ where: { id } });
    if (!item) throw new NotFoundException('Material cost not found');
    return item;
  }

  async update(id: string, updateMaterialCostDto: UpdateMaterialCostDto) {
    await this.findOne(id);
    return this.prisma.materialCost.update({
      where: { id },
      data: updateMaterialCostDto,
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.materialCost.delete({ where: { id } });
  }
}
