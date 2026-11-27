import { Module } from '@nestjs/common';
import { PoiTypeService } from './poi-type.service.js';
import { PoiTypeController } from './poi-type.controller.js';

@Module({
  controllers: [PoiTypeController],
  providers: [PoiTypeService],
})
export class PoiTypeModule {}
