import { Controller, Get, Param, Query } from '@nestjs/common';
import { HotelsService } from './hotels.service';

@Controller('hotels')
export class HotelsController {
  constructor(private readonly hotels: HotelsService) {}

  @Get()
  findAll(@Query('region') region?: string, @Query('kind') kind?: string) {
    return this.hotels.findAll(region, kind);
  }

  @Get('regions')
  regions() {
    return this.hotels.regions();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.hotels.findOne(id);
  }
}
