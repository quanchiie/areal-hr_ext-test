/**
 * Отделы. Вложенная структура через parent_id (ссылка на саму таблицу),
 * принадлежность организации через organization_id.
 */
exports.up = (pgm) => {
  pgm.createTable('departments', {
    id: { type: 'bigserial', primaryKey: true },
    organization_id: {
      type: 'bigint',
      notNullable: true,
      references: 'organizations(id)',
      onDelete: 'RESTRICT',
    },
    parent_id: {
      type: 'bigint',
      references: 'departments(id)',
      onDelete: 'RESTRICT',
    },
    name: { type: 'varchar(255)', notNullable: true },
    comment: { type: 'text' },
    created_at: { type: 'timestamptz', notNullable: true, default: pgm.func('NOW()') },
    updated_at: { type: 'timestamptz', notNullable: true, default: pgm.func('NOW()') },
    deleted_at: { type: 'timestamptz' },
  });

  pgm.createIndex('departments', 'organization_id');
  pgm.createIndex('departments', 'parent_id');
};

exports.down = (pgm) => {
  pgm.dropTable('departments');
};
