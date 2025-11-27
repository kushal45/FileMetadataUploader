import { Controller, Post, Body, Logger } from '@nestjs/common';

@Controller('webhook')
export class WebhookController {
  private readonly logger = new Logger(WebhookController.name);

  @Post()
  receiveWebhook(@Body() payload: any) {
    this.logger.log(`Webhook received: ${JSON.stringify(payload)}`);
    
    return {
      received: true,
      timestamp: new Date().toISOString(),
      message: 'Webhook notification received successfully',
    };
  }
}
