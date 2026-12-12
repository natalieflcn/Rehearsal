
/*
 * MONGODB CODING EXERCISES
 * Junior Full-Stack Developer Interview Practice
 *
 * Use mongosh or MongoDB with a Node.js application.
 * Complete each exercise without looking up a solution first.
 */

// 1. CREATE A DATABASE AND COLLECTION
// Switch to a database named "mern_handbook" and create a collection
// named "users". Insert your first document so the database is persisted.


// 2. INSERT A SINGLE DOCUMENT
// Insert one user into the "users" collection.
// Include a name, email, age, and role.
// Let MongoDB automatically generate the document's _id.


// 3. INSERT MULTIPLE DOCUMENTS
// Insert at least five users into the "users" collection.
// Give each user different values for name, email, age, and role.
// Include at least one user with a different document structure
// to demonstrate MongoDB's flexible schema.


// 4. RETRIEVE ALL DOCUMENTS
// Write a query that retrieves every document from the "users" collection.


// 5. FILTER DOCUMENTS BY A FIELD
// Find all users whose role is "developer".
// Then write another query that finds a user by their email address.


// 6. USE COMPARISON OPERATORS
// Find all users who are older than 25.
// Find all users who are 30 or younger.
// Find all users whose age is between 20 and 35 (inclusive).
// Use the appropriate MongoDB comparison operators.


// 7. COMBINE MULTIPLE FILTER CONDITIONS
// Find all users whose role is "developer" AND whose age is at least 25.
// Write a second query that finds users whose role is either
// "developer" OR "admin".


// 8. USE PROJECTION TO SELECT FIELDS
// Retrieve all users, but only return their name and email.
// Exclude the _id field from the results.


// 9. CREATE DOCUMENTS WITH EMBEDDED OBJECTS
// Insert a user with an embedded "address" document.
// Include street, city, and country inside the address object.
// Write a query that retrieves users located in Puerto Rico.


// 10. RETRIEVE A SPECIFIC DOCUMENT BY ITS _id
// Find a user using their MongoDB ObjectId.
// Practice querying with ObjectId() rather than treating the _id
// as an ordinary string.


// 11. UPDATE A SINGLE DOCUMENT
// Find a user by email and update their role to "admin".
// Use the appropriate MongoDB update method and $set operator.


// 12. UPDATE MULTIPLE DOCUMENTS
// Find all users whose role is "developer" and update their
// department field to "Engineering".
// Make sure the update applies to every matching document.


// 13. ADD A NEW FIELD TO EXISTING DOCUMENTS
// Find all users whose role is "admin".
// Add a new field called "isVerified" and set its value to true.
// Consider what happens when the field does not already exist.


// 14. REPLACE AN ENTIRE DOCUMENT
// Find one user by email and replace their document with a new
// document containing only name, email, age, and role.
// Observe which existing fields are no longer present afterward.


// 15. DELETE A SINGLE DOCUMENT
// Find a user by email and delete only that document.
// Verify that the document no longer exists.


// 16. DELETE MULTIPLE DOCUMENTS
// Delete all users whose role is "guest".
// Verify that other users remain in the collection.


// 17. PRACTICE A COMBINED QUERY
// Find users who are either:
// - Developers older than 25, OR
// - Admins younger than 40.
// Return only their name, email, and role.


// 18. WORK WITH MULTIPLE COLLECTIONS
// Create a second collection called "projects".
// Insert multiple project documents containing a title,
// description, and status.
// Retrieve all projects whose status is "active".


// 19. PRACTICE SAFE DATA DELETION
// Write a query that counts or inspects the documents you intend
// to delete before deleting them.
// Then delete all documents from a separate test collection.
// Avoid accidentally deleting every user in your main collection.


// 20. BUILD A MINI CRUD WORKFLOW
// Using a "products" collection, implement the following workflow:
// - Insert multiple products with name, price, and category.
// - Retrieve all products.
// - Find products belonging to a specific category.
// - Find products below a specified price using a comparison operator.
// - Update the price of one product.
// - Update the category of multiple products.
// - Delete one product.
// - Retrieve the remaining products to verify your changes.
