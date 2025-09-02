import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { PrecioRegionService } from './precio-region.service';
import { CreatePrecioRegionDto } from './dto/create-precio-region.dto';
import { UpdatePrecioRegionDto } from './dto/update-precio-region.dto';

@Controller('precio-region')
export class PrecioRegionController {
  constructor(private readonly precioRegionService: PrecioRegionService) {}

  @Post()
  create(@Body() createPrecioRegionDto: CreatePrecioRegionDto) {
    return this.precioRegionService.create(createPrecioRegionDto);
  }
}
