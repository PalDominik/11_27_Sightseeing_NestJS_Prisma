import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ConfigModule } from '@nestjs/config';
import { TownModule } from './town/town.module.js';
import { PoiTypeModule } from './poi-type/poi-type.module.js';
import { PoiModule } from './poi/poi.module.js';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), TownModule, PoiTypeModule, PoiModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
