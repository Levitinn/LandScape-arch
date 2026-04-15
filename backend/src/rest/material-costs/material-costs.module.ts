import { Module } from '@nestjs/common';
import { MaterialCostsService } from './material-costs.service';
import { MaterialCostsController } from './material-costs.controller';

@Module({
  controllers: [MaterialCostsController],
  providers: [MaterialCostsService],
})
export class MaterialCostsModule {}
