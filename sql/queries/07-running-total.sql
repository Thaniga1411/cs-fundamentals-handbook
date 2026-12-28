-- Question: Show each month's total orders and the running total for the year.
-- Idea: group by month first, then use SUM as a window function ordered by month.
with monthly as (
    select month, sum(amount) as total
    from orders
    group by month
)
select month, total, sum(total) over (order by month) as running_total
from monthly
order by month;
