import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class RecipesService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.recipe.findMany();
  }

  async findOne(id: number) {
    const recipe = await this.prisma.recipe.findUnique({
      where: { id },
    });

    if (!recipe) {
      throw new NotFoundException(`Recipe with id "${id}" not found`);
    }

    return recipe;
  }

  create(data: { title: string; description?: string; instructions?: string }) {
    return this.prisma.recipe.create({
      data,
    });
  }

  async update(
    id: number,
    data: { title?: string; description?: string; instructions?: string },
  ) {
    await this.findOne(id);

    return this.prisma.recipe.update({
      where: { id },
      data,
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    return this.prisma.recipe.delete({
      where: { id },
    });
  }
}