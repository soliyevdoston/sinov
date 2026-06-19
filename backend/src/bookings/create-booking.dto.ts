import {
  IsString,
  IsNotEmpty,
  IsEmail,
  IsInt,
  Min,
  Matches,
} from 'class-validator';

export class CreateBookingDto {
  @IsString()
  @IsNotEmpty()
  hotelId: string;

  @IsString()
  @IsNotEmpty()
  roomId: string;

  @IsString()
  @IsNotEmpty()
  guestName: string;

  @IsEmail()
  email: string;

  // YYYY-MM-DD
  @Matches(/^\d{4}-\d{2}-\d{2}$/, { message: 'checkIn must be YYYY-MM-DD' })
  checkIn: string;

  @Matches(/^\d{4}-\d{2}-\d{2}$/, { message: 'checkOut must be YYYY-MM-DD' })
  checkOut: string;

  @IsInt()
  @Min(1)
  guests: number;
}
