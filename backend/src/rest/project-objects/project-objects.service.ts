import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { CreateProjectObjectDto } from './dto/create-project-object.dto';
import { UpdateProjectObjectDto } from './dto/update-project-object.dto';
import { UpdateProjectObjectBasicDto } from './dto/update-project-object-basic.dto';
import { UpdateProjectObjectContactsDto } from './dto/update-project-object-contacts.dto';
import { UpdateProjectObjectContractsDto } from './dto/update-project-object-contracts.dto';
import { PrismaService } from '../../prisma/prisma.service';
import { stringify } from 'csv-stringify/sync';

@Injectable()
export class ProjectObjectsService {
  constructor(private readonly prisma: PrismaService) {}

  private toJsonArray(value?: unknown[]): Prisma.InputJsonValue | undefined {
    return value as Prisma.InputJsonValue | undefined;
  }

  create(createProjectObjectDto: CreateProjectObjectDto) {
    return this.prisma.projectObject.create({
      data: {
        title: createProjectObjectDto.title,
        address: createProjectObjectDto.address,
        projectNumber: createProjectObjectDto.projectNumber,
        chiefArchitectName: createProjectObjectDto.chiefArchitectName,
        contacts: this.toJsonArray(createProjectObjectDto.contacts),
        contracts: this.toJsonArray(createProjectObjectDto.contracts),
        description: createProjectObjectDto.description,
        budget: createProjectObjectDto.budget,
        status: createProjectObjectDto.status,
        plannedStartAt: createProjectObjectDto.plannedStartAt
          ? new Date(createProjectObjectDto.plannedStartAt)
          : undefined,
        plannedEndAt: createProjectObjectDto.plannedEndAt
          ? new Date(createProjectObjectDto.plannedEndAt)
          : undefined,
      },
      include: { client: true },
    });
  }

  findAll() {
    return this.prisma.projectObject.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        client: true,
        tasks: true,
        milestones: true,
        materialCosts: true,
        attachments: true,
      },
    });
  }

  async findOne(id: string) {
    const object = await this.prisma.projectObject.findUnique({
      where: { id },
      include: {
        client: true,
        tasks: true,
        milestones: true,
        materialCosts: true,
        attachments: true,
      },
    });
    if (!object) throw new NotFoundException('Project object not found');
    return object;
  }

  async update(id: string, updateProjectObjectDto: UpdateProjectObjectDto) {
    await this.findOne(id);
    return this.prisma.projectObject.update({
      where: { id },
      data: {
        title: updateProjectObjectDto.title,
        address: updateProjectObjectDto.address,
        projectNumber: updateProjectObjectDto.projectNumber,
        chiefArchitectName: updateProjectObjectDto.chiefArchitectName,
        contacts: this.toJsonArray(updateProjectObjectDto.contacts),
        contracts: this.toJsonArray(updateProjectObjectDto.contracts),
        description: updateProjectObjectDto.description,
        budget: updateProjectObjectDto.budget,
        status: updateProjectObjectDto.status,
        plannedStartAt: updateProjectObjectDto.plannedStartAt
          ? new Date(updateProjectObjectDto.plannedStartAt)
          : undefined,
        plannedEndAt: updateProjectObjectDto.plannedEndAt
          ? new Date(updateProjectObjectDto.plannedEndAt)
          : undefined,
      },
      include: { client: true },
    });
  }

  async updateBasic(id: string, updateBasicDto: UpdateProjectObjectBasicDto) {
    await this.findOne(id);
    return this.prisma.projectObject.update({
      where: { id },
      data: {
        title: updateBasicDto.title,
        address: updateBasicDto.address,
        projectNumber: updateBasicDto.projectNumber,
        chiefArchitectName: updateBasicDto.chiefArchitectName,
        status: updateBasicDto.status,
      },
      include: { client: true },
    });
  }

  async updateContacts(id: string, updateContactsDto: UpdateProjectObjectContactsDto) {
    await this.findOne(id);
    return this.prisma.projectObject.update({
      where: { id },
      data: { contacts: this.toJsonArray(updateContactsDto.contacts) },
      include: { client: true },
    });
  }

  async updateContracts(id: string, updateContractsDto: UpdateProjectObjectContractsDto) {
    await this.findOne(id);
    return this.prisma.projectObject.update({
      where: { id },
      data: { contracts: this.toJsonArray(updateContractsDto.contracts) },
      include: { client: true },
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.projectObject.delete({ where: { id } });
  }

  async exportCsv(id: string): Promise<string> {
    const object = await this.findOne(id);
    const rows = [
      ['Object ID', object.id],
      ['Title', object.title],
      ['Address', object.address],
      ['Status', object.status],
      ['Budget', object.budget?.toString() ?? ''],
      ['Client', object.client?.fullName ?? ''],
      ['Tasks', String(object.tasks.length)],
      ['Milestones', String(object.milestones.length)],
      ['Materials', String(object.materialCosts.length)],
    ];
    return stringify(rows);
  }
}
