import { Injectable } from '@nestjs/common';
import { CreateTownDto } from './dto/create-town.dto.js';
import { UpdateTownDto } from './dto/update-town.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class TownService {
  constructor(private readonly db :PrismaService){}

  create(createTownDto: CreateTownDto) {
    return this.db.town.create({
      data:createTownDto
    });
  }

  onlyPoi(){
    return this.db.town.findMany(
      {
        select: {Points_of_intres: {include: {type : true}}}
        
      }
    )
  }

  findAll() {
    return this.db.town.findMany(
      {
        include: {Points_of_intres: {include: {type: true}}}
      }
    );
  }

  findOne(id: number) {
    return `This action returns a #${id} town`;
  }

  update(id: number, updateTownDto: UpdateTownDto) {
    return `This action updates a #${id} town`;
  }

  remove(id: number) {
    return `This action removes a #${id} town`;
  }
}
