-- Question: Which departments have an average salary above 80,000?
-- Idea: WHERE filters rows before grouping. HAVING filters the groups afterwards.
select d.name, count(*) as people, round(avg(e.salary)) as average_salary
from employees e
join departments d on d.id = e.department_id
group by d.id, d.name
having avg(e.salary) > 80000
order by average_salary desc;
