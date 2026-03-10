// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyDrHYGuPTlPgcm0uaXSa8cRpLI4KsaAE7M",
    authDomain: "sosanz-edu-app.firebaseapp.com",
    projectId: "sosanz-edu-app",
    storageBucket: "sosanz-edu-app.firebasestorage.app",
    messagingSenderId: "569593631196",
    appId: "1:569593631196:web:bffe171a3f8e4a31dabf19"
};

// Initialize Firebase and Firestore Database using compat libraries
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
// Initialize EmailJS ONLY if it is loaded (prevents error on login page)
if (typeof emailjs !== 'undefined') {
    emailjs.init("gxnLLf17itBkWbBw8");
}

// Function to handle registration
async function handleRegistration(event) {
    event.preventDefault();

    const name = document.getElementById('reg-name').value;
    const phone = document.getElementById('reg-phone').value;
    const email = document.getElementById('reg-email').value;
    const grade = document.getElementById('reg-grade').value;

    const submitBtn = event.target.querySelector('button[type="submit"]');
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Registering...';
    submitBtn.disabled = true;

    try {
        // Generate a random password (6 characters)
        const randomPassword = Math.random().toString(36).slice(-6).toUpperCase();

        // Create an admission number
        const randomID = Math.floor(Math.random() * 900) + 100;
        const admissionNo = `SEC-2026-${randomID}`;

        // Create student object
        const newStudent = {
            name,
            phone,
            email,
            grade,
            admissionNo,
            password: randomPassword,
            createdAt: new Date().toISOString()
        };

        // Save to Firebase Firestore Database
        await db.collection("students").add(newStudent);

        // Send Email using EmailJS
        const emailParams = {
            to_name: name,
            to_email: email,
            admission_no: admissionNo,
            password: randomPassword
        };

        // Wait for the email to be sent
        // Placeholders for your actual EmailJS Service ID and Template ID
        try {
            await emailjs.send("service_ej8tpwd", "template_0c2tq1b", emailParams);
            alert(`Success! Registration Complete.\n\nAn email with the login details has been sent to ${email}.`);
        } catch (emailError) {
            console.error("Failed to send email:", emailError);
            const errorMsg = emailError.text || emailError.message || JSON.stringify(emailError);
            alert(`Success! (But Email failed to send). Error: ${errorMsg}\n\nPlease save these details manually:\nAdmission No: ${admissionNo}\nPassword: ${randomPassword}`);
        }

        // Redirect to login page
        window.location.href = 'index.html';
    } catch (e) {
        console.error("Error adding student: ", e);
        alert("Registration failed! Firebase Error: " + e.message + "\n\nMake sure your Firebase Firestore Rules are set to 'true' (Test Mode).");
        submitBtn.innerHTML = 'Register Now';
        submitBtn.disabled = false;
    }
}

// Function to handle login
async function handleLogin(event) {
    event.preventDefault();

    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();

    const submitBtn = event.target.querySelector('button[type="submit"]');
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Checking...';
    submitBtn.disabled = true;

    try {
        let authenticatedStudent = null;

        // Use a simpler approach: fetch all and match locally to avoid Firebase case-sensitivity issues
        const snapshot = await db.collection("students").get();

        let foundUser = false;
        let passwordMatch = false;

        snapshot.forEach((doc) => {
            const student = doc.data();
            const storedEmail = (student.email || "").toLowerCase().trim();
            const storedAdmission = (student.admissionNo || "").toUpperCase().trim();
            const enteredUser = username.toLowerCase().trim();

            if (storedEmail === enteredUser || storedAdmission === username.toUpperCase().trim()) {
                foundUser = true;
                if (student.password.trim() === password.trim()) {
                    passwordMatch = true;
                    authenticatedStudent = student;
                } else {
                    console.log("Password mismatch. DB Password:", student.password, "Entered:", password);
                }
            }
        });

        if (authenticatedStudent) {
            // Save current session
            sessionStorage.setItem('loggedInStudent', JSON.stringify(authenticatedStudent));
            window.location.href = 'home.html'; // Redirect to main website
        } else {
            if (!foundUser) {
                alert(`Login Failed: We could not find any student with the Admission No/Email: "${username}". Please check for typos.`);
            } else if (!passwordMatch) {
                alert(`Login Failed: Incorrect password for "${username}". Make sure you copied the password exactly as sent in the email without extra spaces.`);
            } else {
                alert('Invalid Email/Admission Number or Password! Please try again.');
            }
            submitBtn.innerHTML = 'Sign In';
            submitBtn.disabled = false;
        }
    } catch (e) {
        console.error("Login error: ", e);
        alert("Login failed! Firebase Error: " + e.message + "\n\nMake sure your Firebase Firestore Rules are set to 'true' (Test Mode).");
        submitBtn.innerHTML = 'Sign In';
        submitBtn.disabled = false;
    }
}

// Attach event listeners when the page loads
document.addEventListener('DOMContentLoaded', () => {
    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegistration);
    }

    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    // Password visibility toggle
    const togglePassword = document.getElementById('toggle-password');
    const passwordInput = document.getElementById('password');

    if (togglePassword && passwordInput) {
        togglePassword.addEventListener('click', function () {
            // Toggle the type attribute
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);

            // Toggle the icon
            this.classList.toggle('fa-eye');
            this.classList.toggle('fa-eye-slash');
        });
    }
});
