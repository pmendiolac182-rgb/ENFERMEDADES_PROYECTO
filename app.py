# backend/app.py
from flask import Flask, request, jsonify
from flask_cors import CORS
import pandas as pd
import os
import uuid
from datetime import datetime

app = Flask(__name__)
CORS(app)

CSV_PATH = os.path.join(os.path.dirname(__file__), "dataset.csv")
# columnas: patient_id,name,timestamp,insulin,weight

def ensure_csv():
    if not os.path.exists(CSV_PATH):
        df = pd.DataFrame(columns=["patient_id","name","timestamp","insulin","weight"])
        df.to_csv(CSV_PATH, index=False)

def load_df():
    ensure_csv()
    return pd.read_csv(CSV_PATH)

def save_row(row):
    ensure_csv()
    df = pd.read_csv(CSV_PATH)
    df = df.append(row, ignore_index=True)
    df.to_csv(CSV_PATH, index=False)

def patients_aggregated():
    """Return list of patients, each with arrays of timestamps, insulin, weight."""
    df = load_df()
    if df.empty:
        return []
    # Ensure timestamp is string
    df['timestamp'] = df['timestamp'].astype(str)
    grouped = df.groupby('patient_id')
    patients = []
    for pid, g in grouped:
        g_sorted = g.sort_values('timestamp')
        patients.append({
            "patient_id": pid,
            "name": g_sorted['name'].fillna("").iloc[0],
            "timestamps": g_sorted['timestamp'].tolist(),
            "insulin": [float(x) if pd.notnull(x) else None for x in g_sorted['insulin'].tolist()],
            "weight": [float(x) if pd.notnull(x) else None for x in g_sorted['weight'].tolist()]
        })
    return patients

@app.route("/get_data", methods=["GET"])
def get_data():
    """
    Returns JSON:
    {
      patients: [ {patient_id, name, timestamps[], insulin[], weight[]}, ... ],
      healthy_ref: { insulin: 100, weight: 70 }
    }
    """
    patients = patients_aggregated()
    # Default healthy reference values (ajusta si quieres)
    healthy_ref = {"insulin": 100, "weight": 70}
    return jsonify({"patients": patients, "healthy_ref": healthy_ref})

@app.route("/add_data", methods=["POST"])
def add_data():
    """
    Accepts JSON body:
    { name: str, insulin: number, weight: number, timestamp?: ISOstring, patient_id?: str }
    If patient_id provided, append record to that patient_id; else create new patient_id.
    """
    payload = request.get_json(force=True)
    name = payload.get("name","")
    insulin = payload.get("insulin")
    weight = payload.get("weight")
    timestamp = payload.get("timestamp")
    if timestamp is None:
        timestamp = datetime.utcnow().isoformat()
    pid = payload.get("patient_id") or str(uuid.uuid4())

    # Append to CSV
    row = {
        "patient_id": pid,
        "name": name,
        "timestamp": timestamp,
        "insulin": insulin,
        "weight": weight
    }
    try:
        save_row(row)
    except Exception as e:
        return jsonify({"ok": False, "error": str(e)}), 500

    # Return the created patient (aggregated form)
    patients = patients_aggregated()
    created = next((p for p in patients if p["patient_id"] == pid), None)
    return jsonify({"ok": True, "patient": created})

if __name__ == "__main__":
    # puerto por defecto 5000
    app.run(host="0.0.0.0", port=5000, debug=True)
