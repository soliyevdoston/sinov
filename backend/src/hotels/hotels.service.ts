import { Injectable, NotFoundException } from '@nestjs/common';
import { HOTELS, Hotel, Room } from './hotels.data';

@Injectable()
export class HotelsService {
  findAll(region?: string, kind?: string): Hotel[] {
    return HOTELS.filter((h) => {
      const okRegion = !region || h.region.toLowerCase() === region.toLowerCase();
      const okKind = !kind || h.kind.toLowerCase() === kind.toLowerCase();
      return okRegion && okKind;
    });
  }

  regions(): string[] {
    return [...new Set(HOTELS.map((h) => h.region))];
  }

  findOne(id: string): Hotel {
    const hotel = HOTELS.find((h) => h.id === id);
    if (!hotel) throw new NotFoundException(`Hotel "${id}" not found`);
    return hotel;
  }

  findRoom(hotelId: string, roomId: string): { hotel: Hotel; room: Room } {
    const hotel = this.findOne(hotelId);
    const room = hotel.rooms.find((r) => r.id === roomId);
    if (!room) throw new NotFoundException(`Room "${roomId}" not found`);
    return { hotel, room };
  }
}
