import { Module } from '@nestjs/common';
import { YahooController } from './yahoo.controller.js';
import { YahooService } from './yahoo.service.js';

@Module({
  controllers: [YahooController],
  providers: [YahooService],
  exports: [YahooService],
})
export class YahooModule {}
