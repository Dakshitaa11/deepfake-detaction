import pymongo

MONGO_URI = "mongodb+srv://sona_db_user:iq8NQ4QPSMS0ulff@cluster0.vjha5s4.mongodb.net/?appName=Cluster0"
client = pymongo.MongoClient(MONGO_URI)
db = client.DeepGuardDB

users_col = db.users
logs_col = db.detection_logs