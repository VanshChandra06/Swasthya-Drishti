from flask import Flask, request, jsonify
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS
import datetime

app = Flask(__name__)
CORS(app)  # Allows your frontend to communicate with this backend

# Connection string for Mac Homebrew MySQL (default user: root, no password)
app.config['SQLALCHEMY_DATABASE_URI'] = 'mysql+pymysql://root@localhost/swasthya_db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db = SQLAlchemy(app)

# --- DATABASE MODELS ---

class Centre(db.Model):
    __tablename__ = 'centres'
    id = db.Column(db.String(50), primary_key=True)
    name = db.Column(db.String(255), nullable=False)
    type = db.Column(db.String(100))
    district = db.Column(db.String(100))
    total_beds = db.Column(db.Integer)
    occupied_beds = db.Column(db.Integer)
    available_beds = db.Column(db.Integer)
    doctor_count = db.Column(db.Integer)
    doctors_present = db.Column(db.Integer)
    last_updated = db.Column(db.DateTime, default=datetime.datetime.utcnow)

class Medicine(db.Model):
    __tablename__ = 'medicines'
    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    centre_id = db.Column(db.String(50), db.ForeignKey('centres.id'))
    name = db.Column(db.String(255))
    stock = db.Column(db.Integer)
    min_stock = db.Column(db.Integer)
    is_essential = db.Column(db.Boolean)

class Doctor(db.Model):
    __tablename__ = 'doctors'
    id = db.Column(db.String(50), primary_key=True)
    centre_id = db.Column(db.String(50), db.ForeignKey('centres.id'))
    name = db.Column(db.String(255))
    is_present = db.Column(db.Boolean)
    last_check_in = db.Column(db.String(10))
    last_check_out = db.Column(db.String(10))

class UpdateLog(db.Model):
    __tablename__ = 'updates'
    update_id = db.Column(db.String(50), primary_key=True)
    centre_id = db.Column(db.String(50), db.ForeignKey('centres.id'))
    timestamp = db.Column(db.DateTime, default=datetime.datetime.utcnow)
    payload = db.Column(db.JSON)


# --- API ROUTES ---

@app.route('/api/state', methods=['GET'])
def get_full_state():
    """Fetches all operational configurations from MySQL and structures it for the frontend."""
    centres = Centre.query.all()
    medicines = Medicine.query.all()
    doctors = Doctor.query.all()
    updates = UpdateLog.query.order_by(UpdateLog.timestamp.desc()).all()

    # Structure data perfectly to match the original frontend state format
    state_centres = [
        {
            "id": c.id, "name": c.name, "type": c.type, "district": c.district,
            "totalBeds": c.total_beds, "occupiedBeds": c.occupied_beds, "availableBeds": c.available_beds,
            "doctorCount": c.doctor_count, "doctorsPresent": c.doctors_present,
            "lastUpdated": c.last_updated.isoformat() if c.last_updated else None
        } for c in centres
    ]

    state_medicines = {}
    for m in medicines:
        if m.centre_id not in state_medicines:
            state_medicines[m.centre_id] = []
        state_medicines[m.centre_id].append({
            "name": m.name, "stock": m.stock, "minStock": m.min_stock, "isEssential": m.is_essential
        })

    state_doctors = {}
    for d in doctors:
        if d.centre_id not in state_doctors:
            state_doctors[d.centre_id] = []
        state_doctors[d.centre_id].append({
            "id": d.id, "name": d.name, "isPresent": d.is_present, 
            "lastCheckIn": d.last_check_in, "lastCheckOut": d.last_check_out
        })
        
    state_updates = [u.payload for u in updates]

    return jsonify({
        "centres": state_centres,
        "medicines": state_medicines,
        "doctors": state_doctors,
        "updates": state_updates
    })


@app.route('/api/updates', methods=['POST'])
def save_update():
    """Receives the structured JSON log from the frontend, updates state records in MySQL, and files an audit trace."""
    data = request.json
    if not data or 'healthCentre' not in data or 'id' not in data['healthCentre']:
        return jsonify({"error": "Invalid payload frame structure"}), 400

    centre_id = data['healthCentre']['id']
    centre = Centre.query.get(centre_id)
    if not centre:
        return jsonify({"error": "Target institutional registry not found"}), 404

    # 1. Update Bed Matrix Allocation
    if data.get('bedUpdate'):
        bu = data['bedUpdate']
        centre.total_beds = bu['newTotalBeds']
        centre.occupied_beds = bu['newOccupiedBeds']
        centre.available_beds = bu['newAvailableBeds']

    # 2. Update Medical Officer Shift Allocation
    if data.get('doctorUpdate'):
        du = data['doctorUpdate']
        doctor = Doctor.query.filter_by(name=du['doctorName'], centre_id=centre_id).first()
        if doctor:
            if du['action'] == 'check_in':
                doctor.is_present = True
                doctor.last_check_in = du['checkInTime']
            else:
                doctor.is_present = False
                doctor.last_check_out = du['checkOutTime']
            centre.doctors_present = du['doctorsPresentAfter']

    # 3. Update Pharmacy Stock Matrix Balance
    if data.get('medicineUpdate'):
        mu = data['medicineUpdate']
        medicine = Medicine.query.filter_by(name=mu['medicineName'], centre_id=centre_id).first()
        if medicine:
            medicine.stock = mu['stockAfter']

    # Save transaction timeline metrics
    centre.last_updated = datetime.datetime.utcnow()
    
    new_log = UpdateLog(
        update_id=data['updateId'],
        centre_id=centre_id,
        payload=data
    )
    
    db.session.add(new_log)
    db.session.commit()

    return jsonify({"message": "Operational database transaction completed successfully", "updateId": data['updateId']}), 201

if __name__ == '__main__':
    # Runs the microservice on port 5000 with hot-reload enabled
    app.run(debug=True, port=5000)