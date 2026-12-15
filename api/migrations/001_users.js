/**
 * Пользователи системы (администраторы и менеджеры по персоналу).
 */
exports.up = (pgm) => {
  pgm.createType('user_role', ['hr', 'admin']);

  pgm.createTable('users', {
    id: { type: 'bigserial', primaryKey: true },
    last_name: { type: 'varchar(255)', notNullable: true },
    first_name: { type: 'varchar(255)', notNullable: true },
    middle_name: { type: 'varchar(255)' },
    login: { type: 'varchar(255)', notNullable: true, unique: true },
    password_hash: { type: 'varchar(255)', notNullable: true },
    role: { type: 'user_role', notNullable: true, default: 'hr' },
    created_at: { type: 'timestamptz', notNullable: true, default: pgm.func('NOW()') },
    updated_at: { type: 'timestamptz', notNullable: true, default: pgm.func('NOW()') },
    deleted_at: { type: 'timestamptz' },
  });
};

exports.down = (pgm) => {
  pgm.dropTable('users');
  pgm.dropType('user_role');
};
