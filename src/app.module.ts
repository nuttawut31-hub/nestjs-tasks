import { Module } from '@nestjs/common';
import { TaskModule } from './task/task.module';
import { PrismaService } from './prisma.service';

@Module({
  imports: [TaskModule],
  providers: [PrismaService],
})
export class AppModule {}
