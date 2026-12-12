/*
=========================================================
MONGODB / MONGOOSE — JUNIOR DEVELOPER INTERVIEW PRACTICE
=========================================================

Use the following collections throughout the exercises:

User
- _id
- name
- email
- password
- age
- role
- createdAt

Project
- _id
- name
- description
- user (ObjectId reference to User)
- createdAt

Task
- _id
- title
- completed
- project (ObjectId reference to Project)
- createdAt

=========================================================


1. CREATE MONGOOSE SCHEMAS

Create three Mongoose schemas:
- User
- Project
- Task

Requirements:
- Define appropriate field types.
- Add required fields.
- Add default values.
- Add timestamps.
- Define appropriate validation rules.
- Export each model from its own file.


2. CONNECT TO MONGODB

Create a database connection using Mongoose.

Requirements:
- Use mongoose.connect().
- Store the connection string in an environment variable.
- Load environment variables using dotenv.
- Handle connection failures.
- Connect to the database before starting the server.

Do not hardcode credentials.


3. CREATE DOCUMENTS

Write Mongoose operations that:
- Create a user.
- Create a project.
- Create a task.

Use Model.create() or new Model().save().

Make sure each document contains the required fields.


4. READ DOCUMENTS

Write queries using:
- find()
- findOne()
- findById()

Requirements:
- Retrieve all users.
- Find a user by email.
- Find a user by ObjectId.
- Retrieve all projects.
- Retrieve all incomplete tasks.

Return only the fields needed using select().


5. UPDATE DOCUMENTS

Write queries that:
- Update a user's name by ID.
- Change a project's description.
- Mark a task as completed.
- Update multiple matching documents.

Practice findByIdAndUpdate() and updateMany().

Use appropriate options to return the updated document
and run schema validators.


6. DELETE DOCUMENTS

Write queries that:
- Delete a user by ID.
- Delete a project by ID.
- Delete all completed tasks.
- Delete multiple matching documents.

Practice findByIdAndDelete(), deleteOne(),
and deleteMany().

Consider what should happen to related documents
when a parent document is deleted.


7. QUERY OPERATORS

Write Mongoose queries using the following operators:

Comparison:
- $gt
- $gte
- $lt
- $lte
- $ne
- $in

Logical:
- $and
- $or
- $not

Requirements:
- Find users older than 21.
- Find users between 18 and 30.
- Find users with specific roles.
- Find projects matching multiple conditions.
- Find tasks that are incomplete OR recently created.


8. FILTER, SORT & LIMIT

Retrieve users with the following requirements:
- Filter users by role.
- Sort by createdAt in descending order.
- Limit results to 10.
- Skip the first 10 results.
- Return only name and email.

Practice find(), sort(), select(), skip(), and limit().


9. PAGINATION

Create a reusable function that retrieves paginated
projects from MongoDB.

Requirements:
- Accept page and limit parameters.
- Convert query parameters into numbers.
- Validate positive values.
- Set a maximum limit of 100.
- Calculate skip.
- Retrieve the requested documents.
- Count the total number of matching documents.
- Return pagination metadata.

Use countDocuments().


10. SCHEMA VALIDATION

Expand your User schema with validation rules.

Requirements:
- Require name and email.
- Enforce a minimum password length.
- Restrict role to an enum of permitted values.
- Validate email format.
- Add minimum and maximum values for age.
- Add a unique index to email.

Test invalid documents and duplicate emails.

Handle MongoDB duplicate key errors separately from
Mongoose validation errors.


11. EMBEDDING VS REFERENCING

Create a User schema that embeds an array of addresses.

Each address should contain:
- Street
- City
- State
- Postal code

Then create a separate Order model that references
a User using ObjectId.

Explain why embedding addresses might make sense,
while referencing orders may be more appropriate.


12. MONGOOSE POPULATE

Create User, Project, and Task models with references.

Requirements:
- Each project references a user.
- Each task references a project.
- Retrieve a project with its associated user.
- Retrieve tasks with their associated projects.
- Use populate() to retrieve referenced documents.
- Select only the necessary fields.

Explain how populate() is similar to a SQL JOIN.


13. ONE-TO-MANY RELATIONSHIPS

Implement a one-to-many relationship between
users and projects.

Requirements:
- A user can create multiple projects.
- Each project belongs to one user.
- Store the user's ObjectId in the project document.
- Retrieve all projects belonging to a specific user.

Use Mongoose queries to retrieve related data.


14. MANY-TO-MANY RELATIONSHIPS

Create Student and Course models.

Requirements:
- A student can enroll in multiple courses.
- A course can contain multiple students.
- Implement a reference-based relationship.
- Retrieve all courses associated with a student.
- Retrieve all students enrolled in a course.

Consider whether you would use arrays of references
or a separate enrollment collection.


15. AGGREGATION PIPELINE

Create an aggregation pipeline for projects.

Requirements:
- Use $match to filter projects.
- Use $group to count projects per user.
- Use $sort to order results.
- Use $project to select output fields.

Return the number of projects created by each user.


16. AGGREGATION WITH $LOOKUP

Create an aggregation pipeline that retrieves projects
and their associated user information.

Requirements:
- Use $lookup to join the projects collection
  with the users collection.
- Use $unwind to access the matching user document.
- Use $project to return selected fields.

Return project name, user name, and user email.


17. DATABASE INDEXING

Create indexes on:
- User email.
- Project user reference.
- Task project reference.

Requirements:
- Use schema.index() or createIndex().
- Create a unique index on email.
- Use explain() to inspect a query.
- Explain why indexes improve read performance.
- Explain how too many indexes can affect writes.


18. PREVENT NOSQL INJECTION

Create a login endpoint that accepts email and password.

Requirements:
- Validate that email and password are strings.
- Reject objects and unexpected data types.
- Validate request data with a schema.
- Never pass an unrestricted req.body directly
  into a MongoDB query.
- Use an explicit email field in the database query.

Test an attempted malicious input containing
a MongoDB operator such as $ne.


19. HANDLE DATABASE ERRORS

Create an Express route that retrieves a project
using its ObjectId.

Requirements:
- Validate the ObjectId format.
- Handle malformed IDs.
- Return 404 if the project doesn't exist.
- Handle database connection/query failures.
- Forward unexpected errors to centralized
  Express error-handling middleware.

Do not expose internal database errors to clients.


20. SOLVE THE N+1 QUERY PROBLEM

Create an endpoint that retrieves 100 projects
and their associated users.

First, implement an inefficient approach that makes
a separate database query for every project's user.

Then refactor it using populate() or aggregation
with $lookup.

Compare the approaches and explain why reducing
unnecessary database queries improves performance.


=========================================================
END OF MONGODB EXERCISES
=========================================================
*/
