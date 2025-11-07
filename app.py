from db_connection import get_db_connection
from flask import Flask, request, jsonify
from flask_cors import CORS
import pymysql
from datetime import datetime
from pymysql import MySQLError as Error


app = Flask(__name__)
CORS(app)  # Allow frontend (JavaScript) to access this API

@app.route('/api/signup', methods=['POST'])
def signup():
    data = request.get_json()
    print("Received user:", data)
    data = request.get_json()
    name = data.get('name')
    email = data.get('email')
    password = data.get('password')
    role = data.get('role')
    conn= get_db_connection()
    cursor= conn.cursor()
    join_date = datetime.now().strftime("%Y-%m-%d")
    cursor.execute("SELECT * FROM users WHERE email = %s", (email,))
    existing_user = cursor.fetchone()

    if existing_user:
        conn.close()
        return jsonify({"error": "Email already registered"}), 400
    insert_query = """
        INSERT INTO users (name, email, password, role, join_date)
        VALUES (%s, %s, %s, %s, %s)
    """
    cursor.execute(insert_query, (name, email, password, role, join_date))
    conn.commit()

    new_user_id = cursor.lastrowid
    conn.close()
    

    # Normally yahan tu DB me insert karega
    # Example response:
    return jsonify({"message": "User registered successfully!", "user": data}), 201
@app.route('/api/login', methods=['POST'])
def login():
    data = request.get_json()
    print("Received user:", data)
    data = request.get_json()
    email = data.get('email')
    password = data.get('password')
    conn= get_db_connection()
    cursor= conn.cursor()
    cursor.execute("SELECT * FROM users WHERE email  = %s and password = %s" , (email,password))
    existing_user = cursor.fetchone()
    if existing_user:
        conn.close()
        join_date_str = str(existing_user['join_date'])  # convert to string for safety
        # Try multiple possible date formats
        possible_formats = [
            "%a, %d %b %Y %H:%M:%S %Z",  # Fri, 31 Oct 2025 00:00:00 GMT
            "%Y-%m-%d %H:%M:%S",         # 2025-10-31 00:00:00
            "%Y-%m-%d"                   # 2025-10-31
        ]

        formatted_date = join_date_str  # fallback
        for fmt in possible_formats:
            try:
                dt = datetime.strptime(join_date_str, fmt)
                formatted_date = dt.strftime("%Y-%m-%d")
                break
            except ValueError:
                continue  # try next format

    existing_user['join_date'] = formatted_date

    return jsonify({
        "message": "logged in successfully",
        "user": existing_user
    }), 200
    return jsonify({"error": "invalid user!", "user": data}), 400

@app.route('/api/bookings', methods=['POST'])
def bookinghistory():
    data = request.get_json()
    email = data.get('email')
    payment_status = "paid"

    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute("SELECT booking_id FROM event_booking_history WHERE booked_by = %s AND payment_status = %s", (email, payment_status))
    booking_ids = [row['booking_id'] for row in cursor.fetchall()]
    print (booking_ids)
    conn.close()

    # If no bookings found
    if not booking_ids:
        return jsonify({"message": "No bookings found for this user."}), 404

    return jsonify({"bookings": booking_ids}), 200

@app.route('/api/booking', methods=['POST'])
def booking():
    data = request.get_json()
    print("Received user:", data)
    data = request.get_json()
    bookingstep = data.get('bookingstep')
    print("booking step:", bookingstep)
   
    match bookingstep:
        case 1: 
            insert_booking_step1(data)
        case 2:
            insert_booking_step2(data)
                    
        case 4:
            insert_booking_step3(data)
        case _:
            return jsonify({"error": "Invalid booking step"}), 400
       # Normally yahan tu DB me insert karega
    # Example response:
    return jsonify({"message": "Booking details inserted into db", "booking_details": data}), 201
def insert_booking_step1(data):
    print("step 1 data:", data)
    booking_id = data.get('booking_id')
    booked_by = data.get('booked_by')
    event_name = data.get('event_name')
    ticket = data.get('ticket')
    event_location = data.get('event_location')
    event_date = data.get('event_date')
    price = data.get('price')
    payment_status = "pending"
    conn= get_db_connection()
    cursor= conn.cursor()
    insert_query = """
        INSERT INTO  event_booking_history( booking_id , payment_status, total_price, event_name, booked_by, event_loc, no_tickets, event_date_time)
        VALUES (%s, %s, %s, %s, %s , %s, %s , %s)
    """
    cursor.execute(insert_query, ( booking_id ,payment_status, price, event_name, booked_by, event_location, ticket, event_date))
    conn.commit()

    new_booking_id = cursor.lastrowid
    conn.close()

def insert_booking_step2(data):
    booking_id = data.get('booking_id')   
    phn_no = data.get('phn_no')
    spl_req = data.get('spl_req')

   
   
    conn= get_db_connection()
    cursor= conn.cursor()
    update_query = """
        UPDATE  event_booking_history set  phn_no = %s , spl_req = %s  where booking_id = %s
       
    """
    cursor.execute(update_query, ( phn_no, spl_req, booking_id))
    conn.commit()

    new_booking_id = cursor.lastrowid
    conn.close()



def insert_booking_step3(data):
    booking_id = data.get('booking_id')
    payment_status = "paid"
    conn= get_db_connection()
    cursor= conn.cursor()
    update_query = """
        update  event_booking_history set payment_status = %s  where booking_id = %s
        """
    cursor.execute(update_query, ( payment_status, booking_id))
    conn.commit()

    new_booking_id = cursor.lastrowid
    conn.close()
    
if __name__ == '__main__':
    app.run(debug=True)


@app.route('/')
def home():
    return "Welcome to the Online Event Portal!"


# Insert participant data
@app.route('/add', methods=['POST'])
def add_participant():
    data = request.get_json()
    name = data.get('name')
    email = data.get('email')
    event_name = data.get('event_name')

    conn = get_db_connection()
    cursor = conn.cursor()
    try:
        cursor.execute(
            """
            INSERT INTO participants (name, email, event_name)
            VALUES (%s, %s, %s)
            """,
            (name, email, event_name),
        )
        conn.commit()
        return jsonify({"message": "Participant added successfully!"})
    finally:
        cursor.close()
        conn.close()
if __name__ == '__main__':
    app.run(debug=True)


    
if __name__ == '__main__':
    app.run(debug=True)
# Retrieve all participants
@app.route('/participants', methods=['GET'])
def get_participants():
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)
    try:
        cursor.execute("SELECT * FROM participants")
        participants = cursor.fetchall()
        return jsonify(participants)
    finally:
        cursor.close()
        conn.close()

if __name__ == '__main__':
    app.run(debug=True)



if __name__ == '__main__':
    app.run(debug=True)