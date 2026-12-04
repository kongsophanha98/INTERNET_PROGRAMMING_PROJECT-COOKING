import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import type { Prisma } from '../generated/prisma/client.js';

@Injectable()
export class BookingsService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.booking.findMany();
  }

  async findOne(id: number) {
    const booking = await this.prisma.booking.findUnique({
      where: { id },
    });

    if (!booking) {
      throw new NotFoundException(`Booking with id "${id}" not found`);
    }

    return booking;
  }

  create(data: { guestName: string; recipeId: number }) {
    const input: Prisma.BookingCreateInput = {
      guestName: data.guestName,
      recipe: {
        connect: { id: data.recipeId },
      },
    };

    return this.prisma.booking.create({ data: input });
  }

  async update(
    id: number,
    data: { guestName?: string; recipeId?: number },
  ) {
    await this.findOne(id);

    const input: Prisma.BookingUpdateInput = {};

    if (data.guestName !== undefined) {
      input.guestName = data.guestName;
    }
    if (data.recipeId !== undefined) {
      input.recipe = {
        connect: { id: data.recipeId },
      };
    }

    return this.prisma.booking.update({
      where: { id },
      data: input,
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    return this.prisma.booking.delete({
      where: { id },
    });
  }
}