import { Module } from '@nestjs/common';
import { PrecioRegionService } from './precio-region.service';
import { PrecioRegionController } from './precio-region.controller';
import { PrecioRegionEntity } from './entities/precio-region.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RegionService } from 'src/region/region.service';
import { RegionEntity } from 'src/region/entities/region.entity';
import { RegionModule } from 'src/region/region.module';

@Module({
  controllers: [PrecioRegionController],
  imports: [
    TypeOrmModule.forFeature([PrecioRegionEntity, RegionEntity]),
    RegionModule,
  ],
  providers: [PrecioRegionService],
})
export class PrecioRegionModule {}
