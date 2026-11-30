import { Injectable } from '@nestjs/common';
import { CreatePoiTypeDto } from './dto/create-poi-type.dto.js';
import { UpdatePoiTypeDto } from './dto/update-poi-type.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class PoiTypeService {

  constructor(private readonly db :PrismaService){}
  create(createPoiTypeDto: CreatePoiTypeDto) {
    return this.db.poiType.create({
      data: createPoiTypeDto
    });
  }

  findAll() {
    return this.db.poiType.findMany({
      distinct: 'id'
    });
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
