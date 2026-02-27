from flask import Flask, request, jsonify
from flask_cors import CORS
import mysql.connector
import os

app = Flask(__name__)

# 🔥 VERY IMPORTANT
CORS(app, supports_credentials=True,origins=["http://localhost:5173"])

JOB_SKILLS = {
    "fullstack": ["html", "css", "javascript", "react", "node", "mysql"],
    "frontend": ["html", "css", "javascript", "react", "bootstrap"],
    "backend": ["python", "java", "node", "mysql", "flask"],
    "java developer": ["java", "spring", "mysql"],
    "react developer": ["javascript", "react", "html", "css"],
    "python developer": ["python", "flask", "mysql"]
}
def get_user_by_email(email):
    db = mysql.connector.connect(
        host="localhost",
        user="root",
        password="19@Dharshini",
        database="joblink"
    )
    cursor = db.cursor(dictionary=True)

    cursor.execute("SELECT * FROM student_table WHERE email=%s", (email,))
    user = cursor.fetchone()

    return user


def get_all_jobs():
    db = mysql.connector.connect(
        host="localhost",
        user="root",
        password="19@Dharshini",
        database="joblink"
    )
    cursor = db.cursor(dictionary=True)

    cursor.execute("SELECT * FROM jobs")
    jobs = cursor.fetchall()

    return jobs

@app.route("/api/register-student", methods=["POST"])
def register():
    try:
        # TEXT DATA
        fullName = request.form.get("fullName")
        phone = request.form.get("phone")
        dob = request.form.get("dob")
        location = request.form.get("location")
        email = request.form.get("email")
        password = request.form.get("password")

        degree = request.form.get("degree")
        college = request.form.get("college")
        cgpa = request.form.get("cgpa")

        skills = request.form.get("skills")

        jobRole = request.form.get("jobRole")
        preferredLocation = request.form.get("preferredLocation")
        expectedSalary = request.form.get("expectedSalary")
        jobType = request.form.get("jobType")

        # FILES
        resume = request.files.get("resume")
        photo = request.files.get("photo")
        role = request.form.get("role")

        

        print(fullName, phone, email, password, resume, jobRole, photo)

        # 👉 DB CONNECTION
        conn = mysql.connector.connect(
            host="localhost",
            user="root",
            password="19@Dharshini",
            database="joblink"
        )

        cursor = conn.cursor(dictionary=True)

        UPLOAD_FOLDER = "uploads"
        os.makedirs(UPLOAD_FOLDER, exist_ok=True)

        if resume:
            resume_path = os.path.join(UPLOAD_FOLDER, resume.filename)
            resume.save(resume_path)

        if photo:
            photo_path = os.path.join(UPLOAD_FOLDER, photo.filename)
            photo.save(photo_path)

        if not photo:
            return jsonify({"error": "Photo is required"}), 400
        
        query = """
            INSERT INTO student_table
            (email, password,
            fullName, phone, dob, location,
            degree, college, cgpa,
            skills,
            resume,
            jobRole, preferredLocation, expectedSalary, jobType,
            photo)
            VALUES (%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s)
            """

        values = (
            email, password,
            fullName, phone, dob, location,
            degree, college, cgpa,
            skills,
            resume.filename if resume else None,
            jobRole, preferredLocation, expectedSalary, jobType,
            photo.filename if photo else None
        )
        

        cursor.execute(query, values)
        conn.commit()

        return jsonify({"message": "User Registered Successfully"}), 200

    except Exception as e:
        print("ERROR:", e)
        return jsonify({"error": str(e)}), 500

@app.route("/api/register-recruiter", methods=["POST"])
def register_recruiter():
    try:
        fullName = request.form.get("fullName")
        phone = request.form.get("phone")
        dob = request.form.get("dob")
        location = request.form.get("location")
        email = request.form.get("email")
        password = request.form.get("password")

        skills = request.form.get("skills")
        workExp = request.form.get("workExperience")
        companyName = request.form.get("companyName")
        companyLocation = request.form.get("companyLocation")
        photo = request.files.get("photo")

        conn = mysql.connector.connect(
            host="localhost",
            user="root",
            password="19@Dharshini",
            database="joblink"
        )

        cursor = conn.cursor(dictionary=True)

        UPLOAD_FOLDER = "uploads"
        os.makedirs(UPLOAD_FOLDER, exist_ok=True)

        if photo:
            photo_path = os.path.join(UPLOAD_FOLDER, photo.filename)
            photo.save(photo_path)

        if not photo:
            return jsonify({"error": "Photo is required"}), 400

        query = """
        INSERT INTO recruiter_table
        (email, password, fullName, phone, dob, location,
         skills, experience, companyName, companyLocation, photo)
        VALUES (%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s)
        """

        values = (
            email, password, fullName, phone, dob, location,
            skills, workExp, companyName, companyLocation,
            photo.filename if photo else None
        )

        cursor.execute(query, values)
        conn.commit()

        return jsonify({"message": "Recruiter Registered Successfully"}), 200

    except Exception as e:
        print("ERROR:", e)
        return jsonify({"error": str(e)}), 500
    
@app.route("/api/login", methods=["POST"])
def login():
    data = request.get_json()

    email = data.get("email")
    password = data.get("password")

    conn = mysql.connector.connect(
        host="localhost",
        user="root",
        password="19@Dharshini",
        database="joblink"
    )
    cursor = conn.cursor(dictionary=True)   # ⭐ important

    try:
        # 🔍 check student
        cursor.execute(
            "SELECT * FROM student_table WHERE email=%s AND password=%s",
            (email, password)
        )
        student = cursor.fetchone()

        if student:
            return jsonify({
                "role": "student",
                "user": student
            })

        # 🔍 check recruiter
        cursor.execute(
            "SELECT * FROM recruiter_table WHERE email=%s AND password=%s",
            (email, password)
        )
        recruiter = cursor.fetchone()

        if recruiter:
            return jsonify({
                "role": "recruiter",
                "user": recruiter
            })

        return jsonify({"message": "Invalid credentials"}), 401

    except Exception as e:
        print("LOGIN ERROR:", e)
        return jsonify({"message": "Server error"}), 500
    
from flask import send_from_directory

UPLOAD_FOLDER = "uploads"

@app.route("/uploads/<filename>")
def uploaded_file(filename):
    return send_from_directory(UPLOAD_FOLDER, filename)

@app.route("/api/jobs", methods=["POST"])
def add_job():
    try:
        data = request.get_json()
        print("DATA:", data)

        recruiterEmail = data.get("recruiterEmail")
        jobTitle = data.get("jobTitle")
        companyName = data.get("companyName")
        salary = data.get("salary")
        location = data.get("location")
        jobType = data.get("jobType")

        if not recruiterEmail:
            return jsonify({"error": "Missing recruiterEmail"}), 400

        db = mysql.connector.connect(
            host="localhost",
            user="root",
            password="19@Dharshini",
            database="joblink"
        )
        cursor = db.cursor()

        query = """
        INSERT INTO jobs (recruiterEmail, jobTitle, companyName, salary, location, jobType)
        VALUES (%s,%s,%s,%s,%s,%s)
        """

        cursor.execute(query, (
            recruiterEmail, jobTitle, companyName, salary, location, jobType
        ))
        db.commit()

        return jsonify({"message": "Job added"}), 200

    except Exception as e:
        print("ERROR:", e)
        return jsonify({"error": str(e)}), 500

@app.route("/api/jobs", methods=["GET"])
def get_jobs():
    email = request.args.get("email")

    if not email:
        return jsonify({"error": "Email is required"}), 400

    db = mysql.connector.connect(
        host="localhost",
        user="root",
        password="19@Dharshini",
        database="joblink"
    )

    cursor = db.cursor(dictionary=True)
    cursor.execute("SELECT * FROM jobs WHERE recruiterEmail=%s", (email,))
    data = cursor.fetchall()

    return jsonify(data), 200

@app.route("/api/jobs/<int:id>", methods=["DELETE"])
def delete_job(id):
    db = mysql.connector.connect(
        host="localhost",
        user="root",
        password="19@Dharshini",
        database="joblink"
    )
    cursor = db.cursor()
    cursor.execute("DELETE FROM jobs WHERE id=%s", (id,))
    db.commit()
    return jsonify({"message":"Deleted"}),200

def calculate_match_percentage(job_title, seeker_skills):
    job_title = job_title.lower().strip()

    required_skills = JOB_SKILLS.get(job_title, [])

    if not required_skills:
        return 0

    seeker_skills_list = [s.strip().lower() for s in seeker_skills.split(",")]

    match_count = 0

    for skill in required_skills:
        if skill in seeker_skills_list:
            match_count += 1

    percentage = (match_count / len(required_skills)) * 100
    return round(percentage)

@app.route("/api/jobs-with-match")
def jobs_with_match():
    email = request.args.get("email")

    user = get_user_by_email(email)

    if not user:
        return jsonify({"error": "User not found"}), 404

    user_skills = [s.strip().lower() for s in user["skills"].split(",")]

    jobs = get_all_jobs()

    results = []

    role_skills_map = {
       
        "frontend": ["html","css","javascript","react","bootstrap"],
        "backend": ["python","flask","mysql","java","spring"],
        "fullstack": ["html","css","javascript","react","python","flask","mysql"],

        "java": ["java","spring","mysql"],
        "react": ["javascript","react","html","css"],
        "python": ["python","flask","mysql"]

    }

    for job in jobs:
        title = job["jobTitle"].lower().replace("developer","").strip()

        required = role_skills_map.get(title, [])

        matched = [s for s in required if s in user_skills]

        percent = int((len(matched) / len(required)) * 100) if required else 0

        job["match"] = percent

        if percent >= 50:
            results.append(job)

    return jsonify(results)

@app.route("/api/profile-match")
def profile_match():
    email = request.args.get("email")

    user = get_user_by_email(email)

    # 🔥 NORMALIZE ROLE
    job_role = user["jobRole"].lower().strip()

    # remove word 'developer'
    job_role = job_role.replace("developer", "").strip()

    role_skills_map = {
        "frontend": ["html", "css", "javascript", "react"],
        "backend": ["python", "flask", "mysql"],
        "fullstack": ["html", "css", "javascript", "react", "python", "flask", "mysql"],
        "java developer": ["java", "spring", "mysql"],
        "react developer": ["javascript", "react", "html", "css"],
        "python developer": ["python", "flask", "mysql"]
    }

    required_skills = role_skills_map.get(job_role, [])

    user_skills = [s.strip().lower() for s in user["skills"].split(",")]

    matched = [s for s in required_skills if s in user_skills]

    percent = int((len(matched) / len(required_skills)) * 100) if required_skills else 0

    return jsonify({
        "match": percent,
        "matchedSkills": matched
    })

# ❗❗ THIS IS IMPORTANT ❗❗
if __name__ == "__main__":
    app.run(debug=True, port=5000)