// Scenario 2.1 – Library Members
// Run: mongosh < scenario_2_1_library/library_members.js

use("library");
db.members.drop();

db.members.insertMany([
  { name: "Ravi", address: { city: "Chennai", pin: "600001" },
    borrowed: ["Python Basics", "MongoDB Guide"], fee: 0 },
  { name: "Kumar", address: { city: "Chennai", pin: "600028" },
    borrowed: [], fee: 0 },
  { name: "Sita", address: { city: "Bengaluru", pin: "560001" },
    borrowed: ["MongoDB Guide"], fee: 50 },
  { name: "Lakshmi", address: { city: "Hyderabad", pin: "500001" },
    borrowed: ["Python Basics"], fee: 120 }
]);

print("\n--- Databases ---");
show dbs;
print("\n--- Collections ---");
show collections;

print("\n--- Step 2: Chennai members ---");
db.members.find({ "address.city": "Chennai" },
  { _id: 0, name: 1, address: 1 }).forEach(printjson);

print("\n--- Step 3: Borrowed MongoDB Guide ---");
db.members.find({ borrowed: "MongoDB Guide" },
  { _id: 0, name: 1, borrowed: 1 }).forEach(printjson);

print("\n--- Step 4: Borrowed both books ($all) ---");
db.members.find({ borrowed: { $all: ["Python Basics", "MongoDB Guide"] } },
  { _id: 0, name: 1 }).forEach(printjson);

print("\n--- Step 5: No borrowed books ($size) ---");
db.members.find({ borrowed: { $size: 0 } },
  { _id: 0, name: 1 }).forEach(printjson);

print("\n--- Step 6: Update Sita's city ---");
printjson(db.members.updateOne(
  { name: "Sita" }, { $set: { "address.city": "Chennai" } }
));

print("\n--- Step 7: Count members with fee > 0 ---");
print(db.members.countDocuments({ fee: { $gt: 0 } }));

print("\n--- Drop collection for cleanup ---");
print(db.members.drop());
