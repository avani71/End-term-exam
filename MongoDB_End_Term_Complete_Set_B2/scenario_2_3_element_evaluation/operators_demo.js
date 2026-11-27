// Scenario 2.3 – Element and Evaluation Operators
// PRACTICE IMPLEMENTATION based on the topic named in the supplied PDF.
// Run: mongosh < scenario_2_3_element_evaluation/operators_demo.js

use("company");
db.employees.drop();

db.employees.insertMany([
  { name: "Asha", age: 24, department: "IT", salary: 45000, email: "asha@example.com", score: 82 },
  { name: "Bharat", age: 31, department: "HR", salary: 52000, score: 68 },
  { name: "Charan", age: 27, department: "IT", salary: 61000, score: 91, email: "charan@example.com" },
  { name: "Diya", age: 22, department: "Sales", salary: 38000, score: 75 },
  { name: "Eshan", age: 35, department: "Finance", salary: 72000, score: 88, email: "eshan@example.com" }
]);

print("\n--- All employees ---");
db.employees.find({}, { _id: 0 }).forEach(printjson);

print("\n--- $exists: employees with an email field ---");
db.employees.find({ email: { $exists: true } },
  { _id: 0, name: 1, email: 1 }).forEach(printjson);

print("\n--- $type: employees whose age is a number ---");
db.employees.find({ age: { $type: "number" } },
  { _id: 0, name: 1, age: 1 }).forEach(printjson);

print("\n--- $gt and $lt: salary between 40000 and 65000 ---");
db.employees.find({ salary: { $gt: 40000, $lt: 65000 } },
  { _id: 0, name: 1, salary: 1 }).forEach(printjson);

print("\n--- $in: employees in IT or Sales ---");
db.employees.find({ department: { $in: ["IT", "Sales"] } },
  { _id: 0, name: 1, department: 1 }).forEach(printjson);

print("\n--- $mod: employees whose age is divisible by 2 ---");
db.employees.find({ age: { $mod: [2, 0] } },
  { _id: 0, name: 1, age: 1 }).forEach(printjson);

print("\n--- $regex: names beginning with C ---");
db.employees.find({ name: { $regex: "^C" } },
  { _id: 0, name: 1 }).forEach(printjson);

print("\n--- $expr: salary greater than score multiplied by 600 ---");
db.employees.find({ $expr: { $gt: ["$salary", { $multiply: ["$score", 600] }] } },
  { _id: 0, name: 1, salary: 1, score: 1 }).forEach(printjson);
