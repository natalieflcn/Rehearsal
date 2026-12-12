
/*
=========================================================
SQL / POSTGRESQL — JUNIOR DEVELOPER INTERVIEW PRACTICE
=========================================================

Use the following database structure throughout the exercises:

users
- id
- name
- email
- age
- created_at

projects
- id
- name
- description
- user_id
- created_at

tasks
- id
- title
- completed
- project_id
- created_at

=========================================================


1. CREATE TABLES & DEFINE A SCHEMA

Create the users, projects, and tasks tables.

Requirements:
- Define appropriate column data types.
- Set primary keys.
- Add NOT NULL constraints where appropriate.
- Add a UNIQUE constraint to users.email.
- Set default values where appropriate.
- Define foreign key relationships between tables.


2. INSERT DATA

Insert at least:
- 5 users.
- 5 projects.
- 10 tasks.

Make sure projects reference existing users and tasks
reference existing projects.

Practice inserting multiple records.


3. SELECT, WHERE, ORDER BY & LIMIT

Write a query that retrieves users who are older than 21.

Requirements:
- Select only name and email.
- Filter users by age.
- Sort alphabetically by name.
- Return only the first 10 results.


4. UPDATE & DELETE

Write SQL queries to:
- Update a user's email by ID.
- Change a task's completed status.
- Delete a task by ID.
- Delete a project by ID.

Consider what should happen to tasks when their
associated project is deleted.


5. FILTERING WITH COMPARISON OPERATORS

Retrieve users whose age:
- Is greater than 18.
- Is greater than or equal to 21.
- Is between 18 and 30.
- Is not equal to 25.

Practice using WHERE, AND, OR, BETWEEN, and NOT.


6. PRIMARY KEYS & FOREIGN KEYS

Create a one-to-many relationship between users
and projects.

Requirements:
- Every project must belong to a user.
- Define user_id as a foreign key.
- Attempt to insert a project referencing a nonexistent
  user.
- Observe how the database handles the invalid reference.

Explain referential integrity in a code comment.


7. INNER JOIN

Write a query that retrieves all projects along with
the name and email of their associated users.

Requirements:
- Join projects and users.
- Match projects.user_id with users.id.
- Return project name, user name, and user email.

Only return projects that have a matching user.


8. LEFT JOIN

Write a query that retrieves all users and their projects.

Requirements:
- Include users who have no projects.
- Return user names and project names.
- Use LEFT JOIN.

Explain why some project values may be NULL.


9. MULTIPLE JOINS

Write a query that retrieves:
- User name.
- Project name.
- Task title.
- Task completion status.

Join all three tables using their foreign key relationships.

Return all matching user, project, and task records.


10. AGGREGATE FUNCTIONS

Write queries using:
- COUNT()
- SUM()
- AVG()
- MIN()
- MAX()

Calculate:
- Total number of users.
- Average user age.
- Total number of tasks.
- Number of completed tasks.
- Number of incomplete tasks.


11. GROUP BY & HAVING

Write a query that counts how many projects each
user has created.

Requirements:
- Group projects by user.
- Return user name and project count.
- Use GROUP BY.
- Use HAVING to return only users with more than
  one project.


12. SUBQUERIES

Write a query that retrieves users who have created
at least one project.

Use a subquery with EXISTS.

Then write another query that retrieves projects
belonging to users older than 25.


13. MANY-TO-MANY RELATIONSHIPS

Create a database structure for students and courses.

Requirements:
- Create a students table.
- Create a courses table.
- Create an enrollments junction table.
- Use foreign keys in the junction table.
- Prevent duplicate student/course enrollments.

Write a query that retrieves all courses for a student.


14. DATABASE NORMALIZATION

Design a normalized database for an online store.

The application needs:
- Customers.
- Products.
- Orders.
- Order items.

Requirements:
- Identify which tables should be created.
- Define primary and foreign keys.
- Avoid unnecessarily duplicating customer and
  product information.
- Establish one-to-many relationships.
- Establish the relationship between orders and products
  through order_items.

Explain why this structure is normalized.


15. PAGINATION

Write a query that retrieves products using pagination.

Requirements:
- Accept a page number.
- Accept a limit.
- Calculate the OFFSET.
- Use LIMIT and OFFSET.
- Sort results consistently.

Test page 1, page 2, and page 3.


16. INDEXES

Create an index on users.email.

Then:
- Write a query that searches for a user by email.
- Create an index on projects.user_id.
- Use EXPLAIN to inspect query execution.
- Explain when an index improves query performance.

Add a comment explaining the tradeoff indexes
introduce for INSERT, UPDATE, and DELETE operations.


17. NULL VALUES

Write queries that:
- Retrieve users without an email.
- Retrieve projects without a description.
- Find tasks with a NULL completion value.
- Update missing descriptions with a default value.

Practice IS NULL and IS NOT NULL.

Explain why comparing a value using = NULL
does not work as expected.


18. TRANSACTIONS

Write a transaction that:
- Creates a new order.
- Inserts multiple order items.
- Updates product inventory.

Requirements:
- Use BEGIN.
- Use COMMIT when every operation succeeds.
- Use ROLLBACK if an operation fails.

Explain why transactions are important when
multiple database operations must succeed together.


19. COMMON TABLE EXPRESSIONS (CTEs)

Write a query using WITH to calculate the number
of tasks associated with each project.

Then retrieve only projects with more than three tasks.

Use a CTE to make the query easier to read.


20. QUERY OPTIMIZATION & N+1 PROBLEM

Imagine your backend retrieves 100 users and then
runs a separate query for each user's projects.

Requirements:
- Explain why this creates an N+1 query problem.
- Rewrite the approach using JOIN.
- Use EXPLAIN ANALYZE to inspect query performance.
- Identify where an index could improve the query.

Explain the difference between executing many
individual queries and retrieving related data together.


=========================================================
END OF SQL EXERCISES
=========================================================
*/
