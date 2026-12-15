/**
 * История изменений. Таблица только для добавления (append-only):
 * записи не редактируются и не удаляются, поэтому updated_at/deleted_at нет.
 * changed_fields — jsonb со списком изменённых полей.
 */
exports.up = (pgm) => {
  pgm.createType('entity_type', [
    'organization',
    'department',
    'position',
    'employee',
    'hr_operation',
  ]);

  pgm.createTable('history_changes', {
    id: { type: 'bigserial', primaryKey: true },
    changed_by: {
      type: 'bigint',
      notNullable: true,
      references: 'users(id)',
      onDelete: 'RESTRICT',
    },
    changed_at: { type: 'timestamptz', notNullable: true, default: pgm.func('NOW()') },
    entity_type: { type: 'entity_type', notNullable: true },
    entity_id: { type: 'bigint', notNullable: true },
    changed_fields: { type: 'jsonb', notNullable: true },
  });

  pgm.createIndex('history_changes', ['entity_type', 'entity_id']);
  pgm.createIndex('history_changes', 'changed_by');
};

exports.down = (pgm) => {
  pgm.dropTable('history_changes');
  pgm.dropType('entity_type');
};
