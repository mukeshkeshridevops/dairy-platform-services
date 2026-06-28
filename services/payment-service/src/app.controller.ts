import { Controller, Get, Post, Body } from '@nestjs/common';

@Controller('payment')
export class AppController {
  @Get()
  getAll() {
    return { message: 'payment-service running' };
  }

  @Post()
  create(@Body() body: any) {
    return body;
  }
}
