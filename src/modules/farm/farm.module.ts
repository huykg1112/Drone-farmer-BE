import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FarmController } from './farm.controller';
import { FarmService } from './farm.service';
import { Farm } from './entities/farm.entity';
import { FarmLocation } from './entities/farm-location.entity';
import { FarmBoundary } from './entities/farm-boundary.entity';
import { FarmImage } from './entities/farm-image.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Farm, FarmLocation, FarmBoundary, FarmImage])],
  controllers: [FarmController],
  providers: [FarmService],
  exports: [FarmService],
})
export class FarmModule {}
