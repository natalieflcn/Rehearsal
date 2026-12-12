
/*
 * MONGODB + MONGOOSE CODING EXERCISES
 * Junior Full-Stack Developer Interview Practice
 *
 * Use Node.js, Express, MongoDB, and Mongoose.
 * Complete each exercise without looking up a solution first.
 */

// 1. CONNECT TO MONGODB
// Create an asynchronous connectDB() function that connects your
// Node.js application to MongoDB using mongoose.connect().
// Store your MongoDB connection string in an environment variable.
// Make sure your Express server only starts after the connection succeeds.


// 2. CREATE A MONGOOSE SCHEMA
// Create a Tour schema with the following fields:
// - name: String, required
// - duration: Number, required
// - maxGroupSize: Number
// - difficulty: String
// - price: Number
// - ratingsAverage: Number
// Define appropriate field types and validation rules.


// 3. CREATE AND EXPORT A MODEL
// Compile your Tour schema into a Mongoose model.
// Export the model so it can be imported and used by controllers
// throughout your application.


// 4. IMPLEMENT SCHEMA VALIDATION AND DEFAULTS
// Add validation rules to your Tour schema:
// - name must be required and have a maximum length.
// - difficulty must only accept "easy", "medium", or "difficult".
// - price must be greater than or equal to zero.
// - ratingsAverage must default to 4.5.
// - duration must have a minimum value of 1.


// 5. CREATE A DOCUMENT
// Using Tour.create(), write a function that creates a new tour.
// Pass the tour information into the function and return the
// newly created document.
// Handle validation or database errors appropriately.


// 6. RETRIEVE DOCUMENTS
// Write controller functions that:
// - Retrieve all tours using Tour.find().
// - Retrieve one tour using Tour.findById().
// - Return a 404 response when a requested tour does not exist.
// Remember to await your Mongoose queries.


// 7. UPDATE A DOCUMENT
// Create a controller that updates a tour using findByIdAndUpdate().
// Return the updated document instead of the original.
// Enable schema validators during the update operation.


// 8. DELETE A DOCUMENT
// Create a controller that deletes a tour using findByIdAndDelete().
// Return an appropriate response when the tour is successfully deleted.
// Handle the case where the tour does not exist.


// 9. BUILD RESTFUL CRUD ROUTES
// Create an Express router for the "tours" resource.
// Implement the following endpoints:
// - GET /api/v1/tours
// - GET /api/v1/tours/:id
// - POST /api/v1/tours
// - PATCH /api/v1/tours/:id
// - DELETE /api/v1/tours/:id
// Connect each route to its corresponding controller.


// 10. SEPARATE ROUTES, CONTROLLERS, AND MODELS
// Refactor your Tour API into three separate files:
// - models/tourModel.js
// - controllers/tourController.js
// - routes/tourRoutes.js
// Import and export the necessary modules using CommonJS.
// Keep database logic in the model, request logic in the controller,
// and endpoint definitions in the router.


// 11. HANDLE ASYNCHRONOUS ERRORS
// Create an asynchronous Express controller that retrieves a tour
// by ID and updates it.
// Use try/catch to handle database errors.
// Return a 404 if no tour is found and a 500 response for unexpected
// server errors.


// 12. HANDLE INVALID OBJECTIDS
// Create a route that retrieves a tour by its MongoDB ObjectId.
// Test what happens when an invalid ID is passed.
// Handle the Mongoose CastError and return an appropriate response
// instead of allowing the request to fail unexpectedly.


// 13. CREATE A REFERENCED RELATIONSHIP
// Create a User model and modify your Tour schema to include
// a reference to the User model.
// Store the user's ObjectId as the reference.
// Use populate() to retrieve a tour along with its referenced user
// information.


// 14. BUILD A REUSABLE API FEATURES CLASS
// Create an APIFeatures class that accepts two constructor arguments:
// - A Mongoose query
// - The query string from an Express request
// Implement chainable methods for:
// - Filtering
// - Sorting
// - Limiting returned fields
// - Pagination
// Return this from each method so the methods can be chained.
// Keep the class reusable across different Mongoose models.


// 15. BUILD A BASIC AGGREGATION PIPELINE
// Create an aggregation pipeline for your Tour collection.
// Use $match to filter tours by difficulty.
// Use $group to calculate:
// - Total number of matching tours
// - Average tour price
// - Minimum tour price
// - Maximum tour price
// Sort the resulting groups by average price.


// 16. AGGREGATE DATA FROM AN ARRAY FIELD
// Assume each tour has a startDates array.
// Build an aggregation pipeline that:
// - Uses $unwind to create a document for each start date.
// - Uses $month to extract the month.
// - Groups tours by month.
// - Uses $sum to count the number of tours per month.
// - Uses $push to collect tour names.
// - Uses $project to format the final output.


// 17. CREATE A VIRTUAL PROPERTY
// Add a virtual property to your Tour schema that calculates
// the duration in weeks based on the duration field (in days).
// Configure the schema so virtual properties appear in JSON
// and object representations.


// 18. IMPLEMENT DOCUMENT MIDDLEWARE
// Add a slug field to your Tour schema.
// Create pre-save middleware that automatically generates a slug
// from the tour name before the document is saved.
// Add post-save middleware that receives the saved document.


// 19. IMPLEMENT QUERY MIDDLEWARE
// Create a Boolean field called secretTour in your Tour schema.
// Add pre-find query middleware that automatically excludes
// secret tours from find operations.
// Use a regular expression to target find-related query methods.
// Also measure query execution time using pre-find and post-find
// middleware.


// 20. IMPLEMENT AGGREGATION MIDDLEWARE
// Add aggregation middleware that automatically excludes secret tours.
// Insert a $match stage at the beginning of the aggregation pipeline.
// Use the aggregation pipeline available through the middleware
// to modify the stages before execution.
