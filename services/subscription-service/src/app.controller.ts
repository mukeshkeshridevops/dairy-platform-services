import { Controller, Get, Post, Body } from '@nestjs/common';

@Controller('subscription')
export class AppController {
  @Get()
  getAll() {
    return { message: 'subscription-service running' };
  }

  @Post()
  create(@Body() body: any) {
    return body;
  }
}
