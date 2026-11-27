import { Injectable } from '@nestjs/common';
import { CreatePoiTypeDto } from './dto/create-poi-type.dto.js';
import { UpdatePoiTypeDto } from './dto/update-poi-type.dto.js';

@Injectable()
export class PoiTypeService {
  create(createPoiTypeDto: CreatePoiTypeDto) {
    return 'This action adds a new poiType';
  }

  findAll() {
    return `This action returns all poiType`;
  }

  findOne(id: number) {
    return `This action returns a #${id} poiType`;
  }

  update(id: number, updatePoiTypeDto: UpdatePoiTypeDto) {
    return `This action updates a #${id} poiType`;
  }

  remove(id: number) {
    return `This action removes a #${id} poiType`;
  }
}
