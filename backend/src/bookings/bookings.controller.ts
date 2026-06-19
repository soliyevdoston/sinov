import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Query,
  BadRequestException,
} from '@nestjs/common';
import { BookingsService } from './bookings.service';
import { CreateBookingDto } from './create-booking.dto';

@Controller('bookings')
export class BookingsController {
  constructor(private readonly bookings: BookingsService) {}

  @Get()
  findAll() {
    return this.bookings.findAll();
  }

  @Get('availability')
  availability(
    @Query('hotelId') hotelId: string,
    @Query('roomId') roomId: string,
    @Query('checkIn') checkIn: string,
    @Query('checkOut') checkOut: string,
  ) {
    if (!hotelId || !roomId || !checkIn || !checkOut) {
      throw new BadRequestException(
        'hotelId, roomId, checkIn and checkOut are required',
      );
    }
    return this.bookings.availability(hotelId, roomId, checkIn, checkOut);
  }

  @Get(':code')
  findOne(@Param('code') code: string) {
    return this.bookings.findByCode(code);
  }

  @Post()
  create(@Body() dto: CreateBookingDto) {
    return this.bookings.create(dto);
  }
}
