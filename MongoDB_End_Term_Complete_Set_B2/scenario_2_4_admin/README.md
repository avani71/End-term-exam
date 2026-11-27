# Scenario 2.4 – Indexing, Replication, Backup and Recovery

**Source-paper limitation:** The supplied PDF introduction names these topics but does not show the detailed Scenario 2.4 task. This folder is a general lab practice implementation, not a confirmed match to the exact exam question.

## A. Indexing
Run:
```bash
mongosh < scenario_2_4_admin/indexing_demo.js
```
This creates:
- An ascending index on `department`
- A unique index on `rollNo`
- An example query and execution statistics

Useful commands:
```javascript
db.students.getIndexes()
db.students.dropIndex("department_1")
db.students.dropIndexes()
```
Do not drop indexes unless your exercise asks you to.

## B. Replication
Read `replica_set_setup.js`. It contains:
- Three local `mongod` terminal commands
- `rs.initiate()` configuration
- `rs.status()` verification
- A small test insert and secondary read instructions

This requires three local MongoDB processes and separate data directories. Create the directories before starting `mongod`. If your MongoDB installation uses a different executable path or service setup, adapt the commands. This is a lab-only configuration.

## C. Backup and recovery
Read `backup_restore_commands.txt`. It uses `mongodump` and `mongorestore`. These tools must be installed separately as MongoDB Database Tools. Restore to `college_restored` first to verify the backup without replacing the original database.

## What to show in an exam
1. `createIndex()` output and `getIndexes()`.
2. A query against the indexed field and its `explain("executionStats")` result.
3. `rs.status()` showing the replica set members and their states.
4. `mongodump` backup command and generated backup folder.
5. `mongorestore` command and verification query against the restored database.
