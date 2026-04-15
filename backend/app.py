from flask import Flask, request, jsonify
from flask_cors import CORS
import bcrypt
import re  
from database import users_col, logs_col 
from utils import run_ela_analysis         

app = Flask(__name__)
CORS(app)

def is_strong_password(password):
    
    regex = r"^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$"
    if re.match(regex, password):
        return True
    return False

@app.route('/api/signup', methods=['POST'])
def signup():
    data = request.json
    name = data.get('name')
    email = data.get('email')
    password = data.get('password')


    if not name or not email or not password:
        return jsonify({"message": "fill all the details!"}), 400

    
    if not is_strong_password(password):
        return jsonify({
            "message": "Make strong password."
        }), 400

    # 3. Check if email already exists
    if users_col.find_one({"email": email}):
        return jsonify({"message": "already registered"}), 400

    # 4. Hash password and Save
    hashed_pw = bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt())
    users_col.insert_one({
        "name": name, 
        "email": email, 
        "password": hashed_pw
    })
    
    return jsonify({"message": "Account created go for login"}), 201

@app.route('/api/login', methods=['POST'])
def login():
    data = request.json
    user = users_col.find_one({"email": data['email']})
    
    if user and bcrypt.checkpw(data['password'].encode('utf-8'), user['password']):
        return jsonify({"message": "Login successful", "user": user['name']}), 200
    
    return jsonify({"message": "check the credential!"}), 401

@app.route('/api/predict', methods=['POST'])
def predict():
    if 'image' not in request.files:
        return jsonify({"error": "Photo kahan hai?"}), 400
        
    file = request.files['image']
    img_path = "temp_upload.jpg"
    file.save(img_path)
    
    score = run_ela_analysis(img_path)
    result = "FAKE" if score > 1.8 else "REAL"
    
    
    logs_col.insert_one({
        "filename": file.filename, 
        "result": result, 
        "score": score
    })
    
    return jsonify({
        "label": result, 
        "score": round(score * 10, 2),
        "message": "Manipulation detected!" if result == "FAKE" else "Authentic Image."
    })

if __name__ == '__main__':
    app.run(port=5000, debug=True)