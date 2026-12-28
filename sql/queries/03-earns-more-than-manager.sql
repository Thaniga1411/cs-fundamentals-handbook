-- Question: Who earns more than their manager?
-- Idea: a self join. Use the same table twice, once as the employee and once as the manager.
select e.name, e.salary, m.name as manager, m.salary as manager_salary
from employees e
join employees m on m.id = e.manager_id
where e.salary > m.salary;
