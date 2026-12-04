// src/bookings/dto/create-booking.dto.ts
import { IsInt, IsNotEmpty, IsString, Min } from 'class-validator';

export class CreateBookingDto {
  @IsString()
  @IsNotEmpty()
  guestName!: string;

  @IsInt()
  @Min(1)
  recipeId!: number;
}