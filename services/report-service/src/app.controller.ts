import { Controller, Get, Post, Body } from '@nestjs/common';

@Controller('report')
export class AppController {
  @Get()
  getAll() {
    return { message: 'report-service running' };
  }

  @Post()
  create(@Body() body: any) {
    return body;
  }
}
