# MongoDB End-Term Exam – Set B2 (Complete Practice Pack)

This pack contains four scenario folders, runnable MongoDB Shell scripts, representative expected outputs, setup notes, and an exam checklist.

## Important source-paper limitation
The supplied PDF contains detailed requirements and expected results for Scenarios 2.1 and 2.2 only. Its introduction names the topics for 2.3 and 2.4 but does not include their detailed questions or expected outputs. Therefore:
- Scenarios 2.1 and 2.2 follow the supplied PDF.
- Scenarios 2.3 and 2.4 are clearly labelled **practice implementations based on the topics named in the PDF**, not guaranteed exact reproductions of your examiner's questions.

## Requirements
- MongoDB Community Server
- MongoDB Shell (`mongosh`)
- For Scenario 2.4 replication: a local MongoDB installation that allows starting three separate `mongod` processes and a terminal with permission to run them.
- For backup/restore: `mongodump` and `mongorestore` (MongoDB Database Tools).

Check installations:
```bash
mongosh --version
mongod --version
mongodump --version
mongorestore --version
```

## Run scripts
From this extracted folder:
```bash
mongosh < scenario_2_1_library/library_members.js
mongosh < scenario_2_2_sales/sales_report.js
mongosh < scenario_2_3_element_evaluation/operators_demo.js
```
The scripts switch databases and insert sample data. Re-running insertion scripts may create duplicate records unless the collection is dropped first; the supplied scripts drop their own demo collection before inserting.

## Scenario 2.4
Read `scenario_2_4_admin/README.md` first. Indexing can be demonstrated in `mongosh`. Replication requires a replica set; backup and restore use separate command-line tools. Do not run the replica-set setup on a production database.

## Exam checklist
1. State the database and collection names.
2. Run the insert script and show inserted documents.
3. Execute each required query/aggregation/administration command.
4. Capture screenshots of commands and outputs from your own MongoDB installation if your examiner requires proof of execution.
5. Explain the purpose of each operator/stage in one sentence.
6. For Scenario 2.4, show index details, replica-set status, and backup/restore verification.

## Notes
- MongoDB-generated ObjectIds, database sizes, server messages, and some field ordering vary by machine/version.
- Expected-output files are representative examples, not screenshots or proof that commands were executed on your machine.
- The data in Scenario 2.1 and 2.2 is reconstructed to match the expected results in the supplied PDF where the PDF does not specify all inserted records.
