-- Question: What is the second highest salary?
-- Idea: the highest salary that is below the maximum. Ties are handled, and the answer is NULL if there isn't one.
select max(salary) as second_highest
from employees
where salary < (select max(salary) from employees);
