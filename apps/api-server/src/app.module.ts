import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { PrismaService } from './prisma.service';
import { ProvisioningService } from './provisioning/provisioning.service';
import { WebsitesController } from './provisioning/websites.controller';

@Module({
  imports: [AuthModule],
  controllers: [AppController, WebsitesController],
  providers: [AppService, PrismaService, ProvisioningService],
})
export class AppModule {}
