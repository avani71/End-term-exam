// Scenario 2.4 – Indexing demonstration
// Run: mongosh < scenario_2_4_admin/indexing_demo.js

use("college");
db.students.drop();

db.students.insertMany([
  { rollNo: 101, name: "Anu", department: "CSE", marks: 88 },
  { rollNo: 102, name: "Bala", department: "ECE", marks: 76 },
  { rollNo: 103, name: "Chitra", department: "CSE", marks: 93 },
  { rollNo: 104, name: "Deepak", department: "ME", marks: 69 },
  { rollNo: 105, name: "Farah", department: "CSE", marks: 81 }
]);

print("\n--- Create ascending index on department ---");
printjson(db.students.createIndex({ department: 1 }));

print("\n--- Create unique index on rollNo ---");
printjson(db.students.createIndex({ rollNo: 1 }, { unique: true }));

print("\n--- List indexes ---");
db.students.getIndexes().forEach(printjson);

print("\n--- Query using indexed department field ---");
db.students.find({ department: "CSE" }, { _id: 0 }).forEach(printjson);

print("\n--- Explain query plan ---");
printjson(db.students.find({ department: "CSE" }).explain("executionStats").executionStats);
