/**
 * Кадровые операции: найм, изменение зарплаты, перевод между отделами, увольнение.
 */
exports.up = (pgm) => {
  pgm.createType('operation_type', [
    'hire',
    'salary_change',
    'department_change',
    'dismissal',
  ]);

  pgm.createTable('hr_operations', {
    id: { type: 'bigserial', primaryKey: true },
    employee_id: {
      type: 'bigint',
      notNullable: true,
      references: 'employees(id)',
      onDelete: 'RESTRICT',
    },
    department_id: {
      type: 'bigint',
      references: 'departments(id)',
      onDelete: 'RESTRICT',
    },
    position_id: {
      type: 'bigint',
      references: 'positions(id)',
      onDelete: 'RESTRICT',
    },
    operation_type: { type: 'operation_type', notNullable: true },
    salary: { type: 'numeric(15, 2)' },
    operation_date: { type: 'date' },
    created_by: {
      type: 'bigint',
      notNullable: true,
      references: 'users(id)',
      onDelete: 'RESTRICT',
    },
    comment: { type: 'text' },
    created_at: { type: 'timestamptz', notNullable: true, default: pgm.func('NOW()') },
    updated_at: { type: 'timestamptz', notNullable: true, default: pgm.func('NOW()') },
    deleted_at: { type: 'timestamptz' },
  });

  pgm.createIndex('hr_operations', 'employee_id');
  pgm.createIndex('hr_operations', 'department_id');
  pgm.createIndex('hr_operations', 'position_id');
};

exports.down = (pgm) => {
  pgm.dropTable('hr_operations');
  pgm.dropType('operation_type');
};
