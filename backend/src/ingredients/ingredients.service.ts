import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class IngredientsService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.ingredient.findMany();
  }

  async findOne(id: number) {
    const ingredient = await this.prisma.ingredient.findUnique({
      where: { id },
    });

    if (!ingredient) {
      throw new NotFoundException(`Ingredient with id "${id}" not found`);
    }

    return ingredient;
  }

  create(data: { name: string; unit: string }) {
    return this.prisma.ingredient.create({
      data,
    });
  }

  async update(id: number, data: { name?: string; unit?: string }) {
    await this.findOne(id);

    return this.prisma.ingredient.update({
      where: { id },
      data,
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    return this.prisma.ingredient.delete({
      where: { id },
    });
  }
}