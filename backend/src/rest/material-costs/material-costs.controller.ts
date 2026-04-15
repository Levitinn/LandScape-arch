import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { MaterialCostsService } from './material-costs.service';
import { CreateMaterialCostDto } from './dto/create-material-cost.dto';
import { UpdateMaterialCostDto } from './dto/update-material-cost.dto';

@Controller('material-costs')
export class MaterialCostsController {
  constructor(private readonly materialCostsService: MaterialCostsService) {}

  @Post()
  create(@Body() createMaterialCostDto: CreateMaterialCostDto) {
    return this.materialCostsService.create(createMaterialCostDto);
  }

  @Get()
  findAll() {
    return this.materialCostsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.materialCostsService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateMaterialCostDto: UpdateMaterialCostDto,
  ) {
    return this.materialCostsService.update(id, updateMaterialCostDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.materialCostsService.remove(id);
  }
}
