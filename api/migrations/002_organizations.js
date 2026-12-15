/**
 * Организации.
 */
exports.up = (pgm) => {
  pgm.createTable('organizations', {
    id: { type: 'bigserial', primaryKey: true },
    name: { type: 'varchar(255)', notNullable: true },
    comment: { type: 'text' },
    created_at: { type: 'timestamptz', notNullable: true, default: pgm.func('NOW()') },
    updated_at: { type: 'timestamptz', notNullable: true, default: pgm.func('NOW()') },
    deleted_at: { type: 'timestamptz' },
  });
};

exports.down = (pgm) => {
  pgm.dropTable('organizations');
};
