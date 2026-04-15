import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ClientsModule } from './rest/clients/clients.module';
import { ProjectObjectsModule } from './rest/project-objects/project-objects.module';
import { TasksModule } from './rest/tasks/tasks.module';
import { MilestonesModule } from './rest/milestones/milestones.module';
import { MaterialCostsModule } from './rest/material-costs/material-costs.module';
import { AttachmentsModule } from './rest/attachments/attachments.module';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [
    PrismaModule,
    ClientsModule,
    ProjectObjectsModule,
    TasksModule,
    MilestonesModule,
    MaterialCostsModule,
    AttachmentsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
