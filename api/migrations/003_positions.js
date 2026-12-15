/**
 * Должности.
 */
exports.up = (pgm) => {
  pgm.createTable('positions', {
    id: { type: 'bigserial', primaryKey: true },
    name: { type: 'varchar(255)', notNullable: true },
    created_at: { type: 'timestamptz', notNullable: true, default: pgm.func('NOW()') },
    updated_at: { type: 'timestamptz', notNullable: true, default: pgm.func('NOW()') },
    deleted_at: { type: 'timestamptz' },
  });
};

exports.down = (pgm) => {
  pgm.dropTable('positions');
};
