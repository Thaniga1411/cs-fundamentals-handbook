-- Question: List each employee with their department name.
-- Idea: INNER JOIN keeps only rows that match on both sides, so Vikram (no department) is left out.
select e.name, d.name as department
from employees e
join departments d on d.id = e.department_id
order by e.id;
