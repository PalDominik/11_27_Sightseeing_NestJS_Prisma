import { Module } from '@nestjs/common';
import { TownService } from './town.service.js';
import { TownController } from './town.controller.js';
import { PrismaModule } from '../prisma/prisma.module.js';

@Module({
  imports: [PrismaModule],
  controllers: [TownController],
  providers: [TownService],
})
export class TownModule {}
