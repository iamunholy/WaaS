import { Controller, Post, Body, UseGuards, Req } from '@nestjs/common';
import { ProvisioningService } from './provisioning.service';
import { AuthGuard } from '@nestjs/passport';
import type { Request } from 'express';

@Controller('api/websites')
@UseGuards(AuthGuard('jwt'))
export class WebsitesController {
  constructor(private readonly provisioningService: ProvisioningService) {}

  @Post()
  async createWebsite(@Req() req: Request, @Body() body: any) {
    const user = req.user as any;
    
    // In a real scenario, this is where we would create a Stripe checkout session.
    // For this functional MVP, we will directly trigger the provisioning
    // since the UI's "Pay & Provision" button is simulating the successful payment.

    return this.provisioningService.provisionNewSite(
      user.email,
      body.subdomain,
      body.businessName
    );
  }
}
