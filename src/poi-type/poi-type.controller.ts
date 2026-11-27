import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { PoiTypeService } from './poi-type.service.js';
import { CreatePoiTypeDto } from './dto/create-poi-type.dto.js';
import { UpdatePoiTypeDto } from './dto/update-poi-type.dto.js';

@Controller('poi-type')
export class PoiTypeController {
  constructor(private readonly poiTypeService: PoiTypeService) {}

  @Post()
  create(@Body() createPoiTypeDto: CreatePoiTypeDto) {
    return this.poiTypeService.create(createPoiTypeDto);
  }

  @Get()
  findAll() {
    return this.poiTypeService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.poiTypeService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updatePoiTypeDto: UpdatePoiTypeDto) {
    return this.poiTypeService.update(+id, updatePoiTypeDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.poiTypeService.remove(+id);
  }
}
