import { Controller, Get, Post, Body } from '@nestjs/common';

@Controller('notification')
export class AppController {
  @Get()
  getAll() {
    return { message: 'notification-service running' };
  }

  @Post()
  create(@Body() body: any) {
    return body;
  }
}
