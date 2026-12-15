/**
 * Сотрудники: ФИО, дата рождения, паспортные данные, адрес регистрации.
 */
exports.up = (pgm) => {
  pgm.createTable('employees', {
    id: { type: 'bigserial', primaryKey: true },
    last_name: { type: 'varchar(255)', notNullable: true },
    first_name: { type: 'varchar(255)', notNullable: true },
    middle_name: { type: 'varchar(255)' },
    birth_date: { type: 'date' },

    passport_series: { type: 'varchar(4)' },
    passport_number: { type: 'varchar(6)' },
    passport_issue_code: { type: 'varchar(7)' },
    passport_issued_by: { type: 'varchar(255)' },
    passport_issue_date: { type: 'date' },

    addr_region: { type: 'varchar(255)' },
    addr_locality: { type: 'varchar(255)' },
    addr_street: { type: 'varchar(255)' },
    addr_house: { type: 'varchar(255)' },
    addr_building: { type: 'varchar(255)' },
    addr_apartment: { type: 'varchar(255)' },

    created_at: { type: 'timestamptz', notNullable: true, default: pgm.func('NOW()') },
    updated_at: { type: 'timestamptz', notNullable: true, default: pgm.func('NOW()') },
    deleted_at: { type: 'timestamptz' },
  });
};

exports.down = (pgm) => {
  pgm.dropTable('employees');
};
