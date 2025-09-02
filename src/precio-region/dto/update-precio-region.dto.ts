import { PartialType } from '@nestjs/mapped-types';
import { CreatePrecioRegionDto } from './create-precio-region.dto';

export class UpdatePrecioRegionDto extends PartialType(CreatePrecioRegionDto) {}
