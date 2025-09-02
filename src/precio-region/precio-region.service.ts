import { BadRequestException, Injectable } from '@nestjs/common';
import { CreatePrecioRegionDto } from './dto/create-precio-region.dto';
import { UpdatePrecioRegionDto } from './dto/update-precio-region.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { PrecioRegionEntity } from './entities/precio-region.entity';
import { Repository } from 'typeorm';
import { RegionEntity } from 'src/region/entities/region.entity';

@Injectable()
export class PrecioRegionService {
  constructor(
    @InjectRepository(PrecioRegionEntity)
    private readonly precioRegionRepository: Repository<PrecioRegionEntity>,

    @InjectRepository(RegionEntity)
    private readonly regionRepository: Repository<RegionEntity>,
  ) {}
  async create(createPrecioRegionDto: CreatePrecioRegionDto) {
    try {
      if (!createPrecioRegionDto)
        throw new BadRequestException(
          `Ingrese datos validos para la insercion`,
        );
      const regiones = await this.regionRepository.find();

      const regionNombre = regiones.find(
        (region) => region.id === createPrecioRegionDto.idRegion,
      )?.nombre;

      const regionPrecio: any = regiones.find(
        (region) => region.id === createPrecioRegionDto.idRegion,
      )?.precio;

      const precioPeso = createPrecioRegionDto.peso * regionPrecio;

      const guardar = {
        total: precioPeso,
        region: regionNombre,
        peso: createPrecioRegionDto.peso,
      };

      const precioGuardar = this.precioRegionRepository.create(guardar);

      return await this.precioRegionRepository.save(precioGuardar);
    } catch (error) {
      throw error;
    }
  }
}
