// mongo/init.js
db = db.getSiblingDB('tracking');
db.createCollection('events');
db.events.createIndex({ booking_id: 1 });
print('Initialized tracking DB and events collection');
