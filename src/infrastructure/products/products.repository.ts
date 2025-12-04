import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProductEntity } from './product.entity';

@Injectable()
export class ProductsRepository {
  constructor(
    @InjectRepository(ProductEntity)
    private readonly repo: Repository<ProductEntity>,
  ) {}

  create(data: Partial<ProductEntity>) {
    return this.repo.create(data);
  }

  async save(product: ProductEntity) {
    return this.repo.save(product);
  }

  async findAll() {
    return this.repo.find();
  }

  async findById(id: string) {
    return this.repo.findOne({ where: { id } });
  }

  async delete(id: string) {
    await this.repo.delete({ id });
  }
}
