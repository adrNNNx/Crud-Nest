import { IsNumber, IsString, MinLength } from 'class-validator';

export class CreatePrecioRegionDto {
  @IsNumber()
  idRegion: number;

  @IsNumber()
  peso: number;
}
