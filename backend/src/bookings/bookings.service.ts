import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { HotelsService } from '../hotels/hotels.service';
import { CreateBookingDto } from './create-booking.dto';

export interface Booking {
  code: string;
  hotelId: string;
  hotelName: string;
  roomId: string;
  roomType: string;
  guestName: string;
  email: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  nights: number;
  total: number; // JPY
  createdAt: string;
}

function nightsBetween(checkIn: string, checkOut: string): number {
  const a = new Date(checkIn + 'T00:00:00Z').getTime();
  const b = new Date(checkOut + 'T00:00:00Z').getTime();
  return Math.round((b - a) / 86_400_000);
}

function overlaps(aIn: string, aOut: string, bIn: string, bOut: string) {
  return aIn < bOut && bIn < aOut;
}

let counter = 1000;

@Injectable()
export class BookingsService {
  private bookings: Booking[] = [];

  constructor(private readonly hotels: HotelsService) {}

  findAll(): Booking[] {
    return [...this.bookings].sort((a, b) =>
      b.createdAt.localeCompare(a.createdAt),
    );
  }

  findByCode(code: string): Booking {
    const found = this.bookings.find(
      (b) => b.code.toLowerCase() === code.toLowerCase(),
    );
    if (!found) throw new NotFoundException(`Booking "${code}" not found`);
    return found;
  }

  /** How many of a room are still free for the given range. */
  availability(hotelId: string, roomId: string, checkIn: string, checkOut: string) {
    const { room } = this.hotels.findRoom(hotelId, roomId);
    const taken = this.bookings.filter(
      (b) =>
        b.hotelId === hotelId &&
        b.roomId === roomId &&
        overlaps(b.checkIn, b.checkOut, checkIn, checkOut),
    ).length;
    const remaining = Math.max(0, room.total - taken);
    return { total: room.total, remaining, available: remaining > 0 };
  }

  create(dto: CreateBookingDto): Booking {
    const { hotel, room } = this.hotels.findRoom(dto.hotelId, dto.roomId);

    const nights = nightsBetween(dto.checkIn, dto.checkOut);
    if (nights < 1) {
      throw new BadRequestException('checkOut must be after checkIn');
    }
    if (dto.guests > room.capacity) {
      throw new BadRequestException(
        `This room holds up to ${room.capacity} guest(s)`,
      );
    }

    const { available } = this.availability(
      dto.hotelId,
      dto.roomId,
      dto.checkIn,
      dto.checkOut,
    );
    if (!available) {
      throw new BadRequestException('No rooms left for these dates');
    }

    const booking: Booking = {
      code: 'YAD-' + ++counter,
      hotelId: hotel.id,
      hotelName: hotel.name,
      roomId: room.id,
      roomType: room.type,
      guestName: dto.guestName,
      email: dto.email,
      checkIn: dto.checkIn,
      checkOut: dto.checkOut,
      guests: dto.guests,
      nights,
      total: nights * room.pricePerNight,
      createdAt: new Date().toISOString(),
    };
    this.bookings.push(booking);
    return booking;
  }
}
