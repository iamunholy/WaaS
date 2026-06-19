import { Controller, Post, Req, Res, Headers, Logger, HttpStatus } from '@nestjs/common';
import type { Request, Response } from 'express';
import { ProvisioningService } from '../provisioning/provisioning.service';
// In a real app, you would import Stripe from 'stripe'
// import Stripe from 'stripe';

@Controller('api/billing')
export class BillingController {
  private readonly logger = new Logger(BillingController.name);
  // private stripe = new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: '2023-10-16' });

  constructor(private readonly provisioningService: ProvisioningService) {}

  @Post('webhook')
  async handleStripeWebhook(
    @Req() req: Request,
    @Res() res: Response,
    @Headers('stripe-signature') signature: string,
  ) {
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
    let event: any; // Would be Stripe.Event

    try {
      // 1. Verify the webhook signature to ensure the payload is genuinely from Stripe
      // event = this.stripe.webhooks.constructEvent(req.body, signature, webhookSecret);
      
      // Mocking the event for the sample code
      event = req.body; 
    } catch (err) {
      this.logger.error(`Webhook signature verification failed: ${err.message}`);
      return res.status(HttpStatus.BAD_REQUEST).send(`Webhook Error: ${err.message}`);
    }

    // 2. Handle specific Stripe events
    switch (event.type) {
      case 'checkout.session.completed':
        const session = event.data.object;
        this.logger.log(`Payment successful for session: ${session.id}`);

        // 3. Extract customer info passed during checkout (e.g., in metadata)
        const customerEmail = session.customer_details?.email || 'customer@example.com';
        const subdomain = session.metadata?.subdomain || `site-${Date.now()}`;
        const businessName = session.metadata?.businessName || 'My New Business';

        // 4. Trigger the provisioning workflow asynchronously
        // We don't await this here because provisioning takes minutes, and Stripe requires a 2xx response immediately
        this.provisioningService.provisionNewSite(customerEmail, subdomain, businessName)
          .then(result => {
            // Success: Update database status to ACTIVE, send welcome email
            this.logger.log(`Site provisioned successfully. URL: ${result.wpAdminUrl}`);
          })
          .catch(error => {
            // Failure: Update database status to FAILED, alert admin, refund user if necessary
            this.logger.error(`Provisioning failed for ${subdomain}. Needs manual intervention.`);
          });

        break;

      case 'invoice.payment_failed':
        const failedInvoice = event.data.object;
        this.logger.warn(`Payment failed for customer: ${failedInvoice.customer}`);
        // Logic to suspend the WordPress container after retries
        break;

      case 'customer.subscription.deleted':
        const deletedSub = event.data.object;
        this.logger.log(`Subscription cancelled: ${deletedSub.id}`);
        // Logic to take down the site gracefully
        break;

      default:
        this.logger.log(`Unhandled event type: ${event.type}`);
    }

    // 5. Acknowledge receipt of the event
    res.json({ received: true });
  }
}
