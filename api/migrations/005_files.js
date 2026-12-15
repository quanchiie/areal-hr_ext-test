/**
 * Файлы (сканы документов и прочие вложения).
 */
exports.up = (pgm) => {
  pgm.createTable('files', {
    id: { type: 'bigserial', primaryKey: true },
    name: { type: 'varchar(255)', notNullable: true },
    path: { type: 'varchar(1024)', notNullable: true },
    created_at: { type: 'timestamptz', notNullable: true, default: pgm.func('NOW()') },
    updated_at: { type: 'timestamptz', notNullable: true, default: pgm.func('NOW()') },
    deleted_at: { type: 'timestamptz' },
  });
};

exports.down = (pgm) => {
  pgm.dropTable('files');
};
