# End-Term Practical Exam Checklist

## Before the exam
- [ ] MongoDB Community Server is installed and running.
- [ ] `mongosh` is installed and opens successfully.
- [ ] MongoDB Database Tools (`mongodump`, `mongorestore`) are installed for backup tasks.
- [ ] Keep this ZIP extracted in an easy-to-find folder.
- [ ] Know how to open Command Prompt/Terminal in the extracted folder.

## During practical execution
- [ ] Select the correct database using `use("databaseName")`.
- [ ] Create/insert the required sample documents.
- [ ] Run each query one by one and observe the output.
- [ ] Explain the MongoDB operator used in each query.
- [ ] Capture your own screenshots if required by the examiner.
- [ ] Verify collection/database names before cleanup or dropping anything.
- [ ] For backup, restore to a separate database first and verify the documents.

## Important commands to remember
```javascript
show dbs
show collections
db.collection.find()
db.collection.insertMany([...])
db.collection.updateOne(filter, update)
db.collection.countDocuments(filter)
db.collection.drop()
db.collection.createIndex({ field: 1 })
db.collection.getIndexes()
```

## Scope warning
Only Scenarios 2.1 and 2.2 are fully specified in the supplied 3-page PDF. Scenarios 2.3 and 2.4 in this pack are topic-based practice examples. Compare them with your teacher's complete question sheet before treating them as the exact exam answers.
