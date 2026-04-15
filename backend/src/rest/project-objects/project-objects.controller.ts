import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Header,
} from '@nestjs/common';
import { ProjectObjectsService } from './project-objects.service';
import { CreateProjectObjectDto } from './dto/create-project-object.dto';
import { UpdateProjectObjectDto } from './dto/update-project-object.dto';
import { UpdateProjectObjectBasicDto } from './dto/update-project-object-basic.dto';
import { UpdateProjectObjectContactsDto } from './dto/update-project-object-contacts.dto';
import { UpdateProjectObjectContractsDto } from './dto/update-project-object-contracts.dto';

@Controller('project-objects')
export class ProjectObjectsController {
  constructor(private readonly projectObjectsService: ProjectObjectsService) {}

  @Post()
  create(@Body() createProjectObjectDto: CreateProjectObjectDto) {
    return this.projectObjectsService.create(createProjectObjectDto);
  }

  @Get()
  findAll() {
    return this.projectObjectsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.projectObjectsService.findOne(id);
  }

  @Get(':id/report/csv')
  @Header('Content-Type', 'text/csv; charset=utf-8')
  async exportCsv(@Param('id') id: string) {
    return this.projectObjectsService.exportCsv(id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateProjectObjectDto: UpdateProjectObjectDto,
  ) {
    return this.projectObjectsService.update(id, updateProjectObjectDto);
  }

  @Patch(':id/basic')
  updateBasic(
    @Param('id') id: string,
    @Body() updateBasicDto: UpdateProjectObjectBasicDto,
  ) {
    return this.projectObjectsService.updateBasic(id, updateBasicDto);
  }

  @Patch(':id/contacts')
  updateContacts(
    @Param('id') id: string,
    @Body() updateContactsDto: UpdateProjectObjectContactsDto,
  ) {
    return this.projectObjectsService.updateContacts(id, updateContactsDto);
  }

  @Patch(':id/contracts')
  updateContracts(
    @Param('id') id: string,
    @Body() updateContractsDto: UpdateProjectObjectContractsDto,
  ) {
    return this.projectObjectsService.updateContracts(id, updateContractsDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.projectObjectsService.remove(id);
  }
}
