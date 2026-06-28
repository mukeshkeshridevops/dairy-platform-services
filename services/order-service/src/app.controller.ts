import { Controller, Get, Post, Body } from '@nestjs/common';

@Controller('order')
export class AppController {
  @Get()
  getAll() {
    return { message: 'order-service running' };
  }

  @Post()
  create(@Body() body: any) {
    return body;
  }
}
