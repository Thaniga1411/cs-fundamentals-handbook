-- Question: Who earns the top two salaries in each department?
-- Idea: DENSE_RANK gives equal salaries the same rank with no gaps. PARTITION BY restarts it for each department.
-- ROW_NUMBER would drop someone on a tie. A window function can't be used in WHERE, so rank in a CTE first.
with ranked as (
    select d.name as department, e.id, e.name, e.salary,
           dense_rank() over (partition by d.id order by e.salary desc) as salary_rank
    from employees e
    join departments d on d.id = e.department_id
)
select department, name, salary, salary_rank
from ranked
where salary_rank <= 2
order by department, salary_rank, id;
