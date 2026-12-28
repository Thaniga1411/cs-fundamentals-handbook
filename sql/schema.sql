-- A small company database. Works in SQLite and MySQL 8. All data is made up.
create table departments (
    id   integer primary key,
    name varchar(50) not null
);
create table employees (
    id            integer primary key,
    name          varchar(50) not null,
    department_id integer,
    manager_id    integer,
    salary        integer not null,
    hired_on      date not null
);
create table orders (
    id          integer primary key,
    employee_id integer not null,
    month       char(7) not null,
    amount      integer not null
);

insert into departments values (1, 'Engineering'), (2, 'Sales'), (3, 'Support'), (4, 'Legal');
insert into employees values
    (1, 'Meera',  1,    null, 150000, '2019-04-01'),
    (2, 'Arjun',  1,    1,     90000, '2021-06-15'),
    (3, 'Divya',  1,    1,     90000, '2022-01-10'),
    (4, 'Karthik', 2,   1,    110000, '2020-02-20'),
    (5, 'Nisha',  2,    4,     60000, '2022-08-01'),
    (6, 'Rahul',  2,    4,    115000, '2021-11-05'),
    (7, 'Sana',   3,    1,     55000, '2023-03-12'),
    (8, 'Vikram', null, 1,     50000, '2023-07-19');
insert into orders values
    (1, 5, '2026-01', 1000), (2, 5, '2026-02', 3000), (3, 5, '2026-03', 2000),
    (4, 6, '2026-01', 4000), (5, 6, '2026-02', 1000), (6, 6, '2026-03', 6000);
