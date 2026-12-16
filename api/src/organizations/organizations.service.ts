import { Inject, Injectable, NotFoundException } from '@nestjs/common';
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

    async findOne(id: number) {
    const { rows } = await this.pool.query(
      `SELECT id, name, comment, created_at, updated_at
       FROM organizations WHERE id = $1 AND deleted_at IS NULL`,
      [id],
    );
    const org = rows[0];
    if (!org) {
      throw new NotFoundException(`Организация с id ${id} не найдена`);
    }
    return org;
  }

  async create(name: string, comment?: string) {
    const { rows } = await this.pool.query(
      `INSERT INTO organizations (name, comment)
       VALUES ($1, $2) RETURNING *`,
      [name, comment ?? null],
    );
    return rows[0];
  }

  async update(id: number, data: { name?: string; comment?: string }) {
    const { rows } = await this.pool.query(
      `UPDATE organizations
       SET name = COALESCE($2, name),
           comment = COALESCE($3, comment),
           updated_at = now()
       WHERE id = $1 AND deleted_at IS NULL
       RETURNING *`,
      [id, data.name ?? null, data.comment ?? null],
    );
    return rows[0] ?? null;
  }

  async softDelete(id: number) {
    const { rows } = await this.pool.query(
      `UPDATE organizations
       SET deleted_at = now(), updated_at = now()
       WHERE id = $1 AND deleted_at IS NULL
       RETURNING id`,
      [id],
    );
    return rows[0] ?? null;
  }
}
