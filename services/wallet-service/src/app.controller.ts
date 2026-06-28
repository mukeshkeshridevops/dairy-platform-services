import { Controller, Get, Post, Body } from '@nestjs/common';

@Controller('wallet')
export class AppController {
  @Get()
  getAll() {
    return { message: 'wallet-service running' };
  }

  @Post()
  create(@Body() body: any) {
    return body;
  }
}
