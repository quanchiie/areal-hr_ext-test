import {
  Body, Controller, Delete, Get, Inject, Param, ParseIntPipe, Patch, Post, Query,
} from '@nestjs/common';
import { DepartmentsService } from './departments.service';

@Controller('departments')
export class DepartmentsController {
  constructor(
    @Inject(DepartmentsService) private readonly service: DepartmentsService,
  ) {}

  @Get()
  findAll(@Query('organization_id') organizationId?: string) {
    const id = organizationId ? Number(organizationId) : undefined;
    return this.service.findAll(id);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Post()
  create(
    @Body()
    body: {
      organization_id: number;
      parent_id?: number;
      name: string;
      comment?: string;
    },
  ) {
    return this.service.create(body);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body()
    body: {
      organization_id?: number;
      parent_id?: number | null;
      name?: string;
      comment?: string | null;
    },
  ) {
    return this.service.update(id, body);
  }

  @Delete(':id')
  softDelete(@Param('id', ParseIntPipe) id: number) {
    return this.service.softDelete(id);
  }
}
