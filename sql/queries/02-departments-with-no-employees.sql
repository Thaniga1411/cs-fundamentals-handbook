-- Question: Which departments have no employees?
-- Idea: LEFT JOIN keeps every department. Where nothing matched, the employee columns are NULL.
select d.name
from departments d
left join employees e on e.department_id = d.id
where e.id is null;
