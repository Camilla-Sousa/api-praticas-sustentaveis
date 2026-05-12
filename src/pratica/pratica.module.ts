import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Pratica, PraticaSchema } from './pratica.shema';
import { PraticaService } from './pratica.service';
import { PraticaController } from './pratica.controller';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Pratica.name, schema: PraticaSchema }
    ])
  ],
  controllers: [PraticaController],
  providers: [PraticaService],
})
export class PraticaModule {}