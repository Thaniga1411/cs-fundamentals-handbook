-- Question: Show everyone's level in the company, starting from the top.
-- Idea: a recursive CTE. Start with people who have no manager, then keep adding the people who report to them.
with recursive chain as (
    select id, name, 1 as level
    from employees
    where manager_id is null
    union all
    select e.id, e.name, c.level + 1
    from employees e
    join chain c on c.id = e.manager_id
)
select level, name
from chain
order by level, id;
