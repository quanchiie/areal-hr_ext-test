import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Pool } from 'pg';

const COLUMNS =
  'id, organization_id, parent_id, name, comment, created_at, updated_at';

// разрешённые для обновления поля — защита от подстановки чужих имён колонок
const UPDATABLE = ['organization_id', 'parent_id', 'name', 'comment'] as const;

@Injectable()
export class DepartmentsService {
  constructor(@Inject('PG_POOL') private pool: Pool) {}

  async findAll(organizationId?: number) {
    const filter = organizationId ? 'AND organization_id = $1' : '';
    const values = organizationId ? [organizationId] : [];
    const { rows } = await this.pool.query(
      `SELECT ${COLUMNS} FROM departments WHERE deleted_at IS NULL ${filter} ORDER BY id`,
      values,
    );
    return rows;
  }

  async findOne(id: number) {
    const { rows } = await this.pool.query(
      `SELECT ${COLUMNS} FROM departments WHERE id = $1 AND deleted_at IS NULL`,
      [id],
    );
    if (!rows[0]) {
      throw new NotFoundException(`Отдел с id ${id} не найден`);
    }
    return rows[0];
  }

  async create(data: {
    organization_id: number;
    parent_id?: number | null;
    name: string;
    comment?: string | null;
  }) {
    const { rows } = await this.pool.query(
      `INSERT INTO departments (organization_id, parent_id, name, comment)
       VALUES ($1, $2, $3, $4)
       RETURNING ${COLUMNS}`,
      [data.organization_id, data.parent_id ?? null, data.name, data.comment ?? null],
    );
    return rows[0];
  }

  async update(
    id: number,
    data: Partial<Record<(typeof UPDATABLE)[number], unknown>>,
  ) {
    const fields: string[] = [];
    const values: unknown[] = [];
    for (const key of UPDATABLE) {
      if (data[key] !== undefined) {
        values.push(data[key]);
        fields.push(`${key} = $${values.length}`);
      }
    }
    if (!fields.length) {
      return this.findOne(id);
    }
    fields.push('updated_at = now()');
    values.push(id);
    const { rows } = await this.pool.query(
      `UPDATE departments SET ${fields.join(', ')}
       WHERE id = $${values.length} AND deleted_at IS NULL
       RETURNING ${COLUMNS}`,
      values,
    );
    if (!rows[0]) {
      throw new NotFoundException(`Отдел с id ${id} не найден`);
    }
    return rows[0];
  }

  async softDelete(id: number) {
    const { rowCount } = await this.pool.query(
      `UPDATE departments SET deleted_at = now(), updated_at = now()
       WHERE id = $1 AND deleted_at IS NULL`,
      [id],
    );
    if (!rowCount) {
      throw new NotFoundException(`Отдел с id ${id} не найден`);
    }
    return { deleted: true };
  }
}
