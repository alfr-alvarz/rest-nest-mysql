import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';
import { Producto } from './entities/producto.entity';

@Injectable()
export class ProductosService {
  constructor(
    @InjectRepository(Producto)
    // CORREGIDO: Se usaron < y > en lugar de &lt; y &gt;
    private readonly productoRepository: Repository<Producto>,
  ) {}

  // CORREGIDO: Se usaron < y >
  async create(createProductoDto: CreateProductoDto): Promise<Producto> {
    try {
      const producto = this.productoRepository.create(createProductoDto);
      return await this.productoRepository.save(producto);
    } catch (error) {
      throw new BadRequestException('Error al crear el producto');
    }
  }

  // CORREGIDO: Se usaron < y >
  async findAll(): Promise<Producto[]> {
    return await this.productoRepository.find();
  }

  // CORREGIDO: Se usaron < y >
  async findOne(id: number): Promise<Producto> {
    const producto = await this.productoRepository.findOneBy({ id });
    if (!producto) {
      throw new NotFoundException('Producto con ID ' + id + ' no encontrado');
    }
    return producto;
  }

  // CORREGIDO: Se usaron < y > y se agregó la llave de apertura {
  async update(
    id: number,
    updateProductoDto: UpdateProductoDto,
  ): Promise<Producto> {
    const producto = await this.findOne(id);
    const productoActualizado = Object.assign(producto, updateProductoDto);
    return await this.productoRepository.save(productoActualizado);
  }

  // CORREGIDO: Se usaron < y >
  async remove(id: number): Promise<void> {
    const producto = await this.findOne(id); // Verifica si existe primero
    await this.productoRepository.softDelete(id);
  }
}
