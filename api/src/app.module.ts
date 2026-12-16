import { Module } from '@nestjs/common';
import { DatabaseModule } from './database/database.module';
import { OrganizationsModule } from './organizations/organizations.module';
import { DepartmentsModule } from './departments/departments.module';

@Module({
  imports: [DatabaseModule, OrganizationsModule, DepartmentsModule],
})
export class AppModule {}
