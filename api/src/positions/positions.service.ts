import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Pool } from 'pg';

const COLUMNS = 'id, name, comment, created_at, updated_at';

// разрешённые для обновления поля — защита от подстановки чужих имён колонок
const UPDATABLE = ['name', 'comment'] as const;

@Injectable()
export class PositionsService {
  constructor(@Inject('PG_POOL') private pool: Pool) {}

  async findAll() {
    const { rows } = await this.pool.query(
      `SELECT ${COLUMNS} FROM positions WHERE deleted_at IS NULL ORDER BY id`,
    );
    return rows;
  }

  async findOne(id: number) {
    const { rows } = await this.pool.query(
      `SELECT ${COLUMNS} FROM positions WHERE id = $1 AND deleted_at IS NULL`,
      [id],
    );
    if (!rows[0]) {
      throw new NotFoundException(`Должность с id ${id} не найдена`);
    }
    return rows[0];
  }

  async create(data: { name: string; comment?: string | null }) {
    const { rows } = await this.pool.query(
      `INSERT INTO positions (name, comment)
       VALUES ($1, $2)
       RETURNING ${COLUMNS}`,
      [data.name, data.comment ?? null],
    );
    return rows[0];
  }

  async update(id: number, data: Partial<Record<(typeof UPDATABLE)[number], unknown>>) {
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
      `UPDATE positions SET ${fields.join(', ')}
       WHERE id = $${values.length} AND deleted_at IS NULL
       RETURNING ${COLUMNS}`,
      values,
    );
    if (!rows[0]) {
      throw new NotFoundException(`Должность с id ${id} не найдена`);
    }
    return rows[0];
  }

  async softDelete(id: number) {
    const { rowCount } = await this.pool.query(
      `UPDATE positions SET deleted_at = now(), updated_at = now()
       WHERE id = $1 AND deleted_at IS NULL`,
      [id],
    );
    if (!rowCount) {
      throw new NotFoundException(`Должность с id ${id} не найдена`);
    }
    return { deleted: true };
  }
}
