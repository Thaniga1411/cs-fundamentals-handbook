-- Question: How did each salesperson's orders change from the month before?
-- Idea: LAG reads the previous row in the same partition. The first month has none, so it is NULL.
select e.name, o.month, o.amount,
       o.amount - lag(o.amount) over (partition by o.employee_id order by o.month) as change_from_last
from orders o
join employees e on e.id = o.employee_id
order by e.name, o.month;
