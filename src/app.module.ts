import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PraticaModule } from './pratica/pratica.module';

@Module({
  imports: [
    MongooseModule.forRoot('SUA_STRING_DO_MONGO_AQUI'),
    PraticaModule,
  ],
})
export class AppModule {}