import { Module } from '@nestjs/common';
import { ProjectObjectsService } from './project-objects.service';
import { ProjectObjectsController } from './project-objects.controller';

@Module({
  controllers: [ProjectObjectsController],
  providers: [ProjectObjectsService],
})
export class ProjectObjectsModule {}
