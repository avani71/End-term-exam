// Scenario 2.4 – Local replica set setup commands
// Run these in separate terminal windows, not inside mongosh.
// Use a TEST/LAB environment only. Do not use on production data.
//
// Terminal 1:
// mongod --replSet rs0 --port 27017 --dbpath ./data/rs0-1 --bind_ip localhost
//
// Terminal 2:
// mongod --replSet rs0 --port 27018 --dbpath ./data/rs0-2 --bind_ip localhost
//
// Terminal 3:
// mongod --replSet rs0 --port 27019 --dbpath ./data/rs0-3 --bind_ip localhost
//
// Then connect:
// mongosh --port 27017
//
// In mongosh, initialize the replica set:
rs.initiate({
  _id: "rs0",
  members: [
    { _id: 0, host: "localhost:27017" },
    { _id: 1, host: "localhost:27018" },
    { _id: 2, host: "localhost:27019" }
  ]
});

// Check status:
rs.status();

// Check which node is primary:
db.hello();

// Insert a test document on the primary:
use("replication_demo");
db.check.insertOne({ message: "Replica set test", createdAt: new Date() });

// To read from a secondary in a separate mongosh connection:
// mongosh --port 27018
// rs.secondaryOk(); // lab/demo only; enables reads from secondary in this shell
// use("replication_demo")
// db.check.find()
//
// Note: election and initial synchronization take time. A node may temporarily
// report STARTUP/SECONDARY while the replica set is becoming ready.
