import { Controller, Get, Post, Body } from '@nestjs/common';

@Controller('user')
export class AppController {
  @Get()
  getAll() {
    return { message: 'user-service running' };
  }

  @Post()
  create(@Body() body: any) {
    return body;
  }
}
