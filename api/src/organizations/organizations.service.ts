import { Inject, Injectable } from '@nestjs/common';
import { Pool } from 'pg';

@Injectable()
export class OrganizationsService {
  constructor(@Inject('PG_POOL') private readonly pool: Pool) {}

  async findAll() {
    const { rows } = await this.pool.query(
      `SELECT id, name, comment, created_at, updated_at
       FROM organizations WHERE deleted_at IS NULL ORDER BY id`,
    );
    return rows;
  }

  async create(name: string, comment?: string) {
    const { rows } = await this.pool.query(
      `INSERT INTO organizations (name, comment)
       VALUES ($1, $2) RETURNING *`,
      [name, comment ?? null],
    );
    return rows[0];
  }
}
