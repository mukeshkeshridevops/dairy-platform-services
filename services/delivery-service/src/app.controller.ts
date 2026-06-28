import { Controller, Get, Post, Body } from '@nestjs/common';

@Controller('delivery')
export class AppController {
  @Get()
  getAll() {
    return { message: 'delivery-service running' };
  }

  @Post()
  create(@Body() body: any) {
    return body;
  }
}
