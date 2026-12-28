-- Question: Who earns more than their own department's average?
-- Idea: a correlated subquery. The inner query uses the outer row's department.
select e.name, e.salary
from employees e
where e.salary > (select avg(x.salary) from employees x where x.department_id = e.department_id)
order by e.salary desc;
