// ---------- STUDENT REGISTER ----------
function registerStudent() {
  let students = JSON.parse(localStorage.getItem("students")) || [];

  let student = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    password: document.getElementById("password").value
  };

  students.push(student);
  localStorage.setItem("students", JSON.stringify(students));

  alert("Registration Successful");
  window.location.href = "student-login.html";
}

// ---------- STUDENT LOGIN ----------
function loginStudent() {
  let students = JSON.parse(localStorage.getItem("students")) || [];
  let email = document.getElementById("loginEmail").value;
  let password = document.getElementById("loginPassword").value;

  let validUser = students.find(
    s => s.email === email && s.password === password
  );

  if (validUser) {
    alert("Login Successful");
    window.location.href = "student-complaint.html";
  } else {
    alert("Invalid Login");
  }
}

// ---------- SUBMIT COMPLAINT ----------
function submitComplaint() {
  let complaints = JSON.parse(localStorage.getItem("complaints")) || [];

  let complaintData = {
    name: document.getElementById("studentName").value,
    department: document.getElementById("department").value,
    year: document.getElementById("year").value,
    complaint: document.getElementById("complaint").value
  };

  complaints.push(complaintData);
  localStorage.setItem("complaints", JSON.stringify(complaints));

  alert("Complaint Submitted");
}

// ---------- ADMIN LOGIN ----------
function loginAdmin() {
  let email = document.getElementById("adminEmail").value;
  let password = document.getElementById("adminPassword").value;

  if (email === "admin@gmail.com" && password === "admin123") {
    window.location.href = "admin-dashboard.html";
  } else {
    alert("Invalid Admin Credentials");
  }
}

// ---------- LOAD COMPLAINTS ----------
function loadComplaints() {
  let complaints = JSON.parse(localStorage.getItem("complaints")) || [];
  let output = "";

  complaints.forEach((c, index) => {
    output += `
      <p>
        <b>${index + 1}. ${c.name}</b><br>
        Department: ${c.department}<br>
        Year: ${c.year}<br>
        Complaint: ${c.complaint}
      </p><hr>
    `;
  });

  document.getElementById("complaintList").innerHTML = output;
}
