import { Controller, Get, Post, Body } from '@nestjs/common';

@Controller('product')
export class AppController {
  @Get()
  getAll() {
    return { message: 'product-service running' };
  }

  @Post()
  create(@Body() body: any) {
    return body;
  }
}
