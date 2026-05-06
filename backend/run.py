import os
from dotenv import load_dotenv
from flask import Flask
from flask_cors import CORS
from flask import Blueprint
from app.routes import main

load_dotenv()
app = Flask(__name__)
app.register_blueprint(main)
CORS(app)

if __name__ == "__main__":
    app.run(host=(os.getenv("DB_HOST")), port=int(os.getenv("PORT",5002)), debug=True)