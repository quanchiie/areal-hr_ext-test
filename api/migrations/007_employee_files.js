/**
 * Связь сотрудников и файлов (сканы паспорта и другие вложения).
 */
exports.up = (pgm) => {
  pgm.createTable('employee_files', {
    id: { type: 'bigserial', primaryKey: true },
    employee_id: {
      type: 'bigint',
      notNullable: true,
      references: 'employees(id)',
      onDelete: 'RESTRICT',
    },
    file_id: {
      type: 'bigint',
      notNullable: true,
      unique: true,
      references: 'files(id)',
      onDelete: 'RESTRICT',
    },
    created_at: { type: 'timestamptz', notNullable: true, default: pgm.func('NOW()') },
    updated_at: { type: 'timestamptz', notNullable: true, default: pgm.func('NOW()') },
    deleted_at: { type: 'timestamptz' },
  });

  pgm.createIndex('employee_files', 'employee_id');
};

exports.down = (pgm) => {
  pgm.dropTable('employee_files');
};
