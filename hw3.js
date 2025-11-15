/*
Name: Danelis Rodriguez Urbina
File: hw2.js
Date: 11/14/2025
Version: 4.0
*/


// ================== SMALL UTILITIES ==================

function setError(id, msg) {
    const el = document.getElementById(id);
    if (el) el.innerHTML = msg || "";
}

// ================== DATE + INITIAL SETUP ==================

document.addEventListener("DOMContentLoaded", function () {
    // Put today's date in header
    const todaySpan = document.getElementById("today");
    if (todaySpan) {
        const now = new Date();
        const opts = { weekday: "long", month: "short", day: "numeric", year: "numeric" };
        todaySpan.textContent = now.toLocaleDateString(undefined, opts);
    }

    // Initialize slider label
    updateSeverityLabel();

    // Guard final submit: if someone skips Validate
    const form = document.getElementById("patientForm");
    if (form) {
        form.addEventListener("submit", function (e) {
            if (!validateEverything(true)) {   // true = don't pop alert again
                e.preventDefault();
                showAlert();
            }
        });
    }
});

// ================== ALERT BOX ==================

function showAlert() {
    var alertBox = document.getElementById("alert-box");
    var closeAlert = document.getElementById("close-alert");

    if (!alertBox || !closeAlert) return;

    alertBox.style.display = "block";
    closeAlert.onclick = function () {
        alertBox.style.display = "none";
    };
}

// ================== FIELD VALIDATIONS ==================

// ---- First Name (enhanced) ----
function validateFname() {
    let fname = document.getElementById("fname").value.trim();
    const namePattern = /^[a-zA-Z'-]+$/;

    if (fname === "") {
        setError("fname-error", "First name field cannot be empty");
        return false;
    } else {
        if (!fname.match(namePattern)) {
            setError("fname-error", "Letters, apostrophes, and dashes only.");
            return false;
        } else if (fname.length < 2) {
            setError("fname-error", "First name cannot be less than 2 characters.");
            return false;
        } else if (fname.length > 30) {
            setError("fname-error", "First name cannot be more than 30 characters.");
            return false;
        } else {
            setError("fname-error", "");
            return true;
        }
    }
}

// ---- Middle Initial (single uppercase letter, optional) ----
function validateMini() {
    let mini = document.getElementById("mini").value;

    if (mini === "") {
        // blank is ok
        setError("mini-error", "");
        return true;
    }

    mini = mini.toUpperCase();
    document.getElementById("mini").value = mini;

    const namePattern = /^[A-Z]$/;
    if (!mini.match(namePattern)) {
        setError("mini-error", "Middle initial must be a single uppercase letter");
        return false;
    } else {
        setError("mini-error", "");
        return true;
    }
}

// ---- Last Name (same rules as first) ----
function validateLname() {
    let lname = document.getElementById("lname").value.trim();
    const namePattern = /^[a-zA-Z'-]+$/;

    if (lname === "") {
        setError("lname-error", "Last name field cannot be empty");
        return false;
    } else {
        if (!lname.match(namePattern)) {
            setError("lname-error", "Letters, apostrophes, and dashes only.");
            return false;
        } else if (lname.length < 1) {
            setError("lname-error", "Last name must have at least 1 character.");
            return false;
        } else if (lname.length > 30) {
            setError("lname-error", "Last name cannot be more than 30 characters.");
            return false;
        } else {
            setError("lname-error", "");
            return true;
        }
    }
}

// ---- Date of Birth (no future, <=120 years) ----
function validateDob() {
    const input = document.getElementById("dob");
    const value = input.value;

    if (!value) {
        setError("dob-error", "Date of birth is required.");
        return false;
    }

    const dob = new Date(value + "T00:00:00");
    const today = new Date();
    const ageYears = today.getFullYear() - dob.getFullYear();

    if (dob > today) {
        setError("dob-error", "Date of birth cannot be in the future.");
        return false;
    }
    if (ageYears > 120) {
        setError("dob-error", "Age cannot be more than 120 years.");
        return false;
    }

    setError("dob-error", "");
    return true;
}

// ---- SSN / ID ----
function validateSsn() {
    const el = document.getElementById("ssn");
    const raw = el.value.trim();
    const digits = raw.replace(/\D/g, "");

    if (!raw) {
        setError("ssn-error", "ID is required.");
        return false;
    } else if (digits.length !== 9) {
        setError("ssn-error", "ID must be exactly 9 digits.");
        return false;
    }

    setError("ssn-error", "");
    return true;
}

// optional: format as you type into ###-##-#### (if you use oninput="formatSsn()")
function formatSsn() {
    const el = document.getElementById("ssn");
    let digits = el.value.replace(/\D/g, "").slice(0, 9); // max 9 digits

    let formatted = "";
    if (digits.length > 0) {
        formatted = digits.substring(0, 3);
    }
    if (digits.length >= 4) {
        formatted += "-" + digits.substring(3, 5);
    }
    if (digits.length >= 6) {
        formatted += "-" + digits.substring(5);
    }

    el.value = formatted;
}

// ---- Address 1 ----
function validateAddress1() {
    const v = document.getElementById("address1").value.trim();
    if (!v) {
        setError("address1-error", "Address Line 1 is required.");
        return false;
    } else if (v.length < 2 || v.length > 30) {
        setError("address1-error", "Address Line 1 must be 2–30 characters.");
        return false;
    }
    setError("address1-error", "");
    return true;
}

// ---- Address 2 (optional) ----
function validateAddress2() {
    const v = document.getElementById("address2").value.trim();
    if (!v) {
        setError("address2-error", "");
        return true;
    }
    if (v.length < 2 || v.length > 30) {
        setError("address2-error", "If filled, Address Line 2 must be 2–30 characters.");
        return false;
    }
    setError("address2-error", "");
    return true;
}

// ---- City ----
function validateCity() {
    const city = document.getElementById("city").value.trim();
    if (!city) {
        setError("city-error", "City can't be blank");
        return false;
    } else {
        setError("city-error", "");
        return true;
    }
}

// ---- State (dropdown) ----
function validateState() {
    const state = document.getElementById("state").value;
    if (!state) {
        setError("state-error", "Please select a state.");
        return false;
    }
    setError("state-error", "");
    return true;
}

// ---- ZIP ----
function validateZcode() {
    const v = document.getElementById("zcode").value.trim();
    const re = /^\d{5}(-\d{4})?$/;

    if (!v) {
        setError("zcode-error", "ZIP code is required.");
        return false;
    } else if (!re.test(v)) {
        setError("zcode-error", "Use 12345 or 12345-6789.");
        return false;
    }

    setError("zcode-error", "");
    return true;
}

// ---- Email ----
function validateEmail() {
    const el = document.getElementById("email");
    el.value = el.value.trim().toLowerCase();
    const v = el.value;
    const re = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,20}$/;

    if (!v) {
        setError("email-error", "Email is required.");
        return false;
    } else if (!re.test(v)) {
        setError("email-error", "Enter a valid email like name@uh.edu.");
        return false;
    }

    setError("email-error", "");
    return true;
}

// ---- Phone ----
function validatePhone() {
    const v = document.getElementById("phone").value.trim();
    const re = /^[0-9]{3}-[0-9]{3}-[0-9]{4}$/;

    if (!v) {
        setError("phone-error", "Phone number is required.");
        return false;
    } else if (!re.test(v)) {
        setError("phone-error", "Use format 000-000-0000.");
        return false;
    }

    setError("phone-error", "");
    return true;
}

// ---- User ID ----
function validateUID() {
    const uidEl = document.getElementById("uid");
    const value = uidEl.value.trim();
    let error = "";

    if (!value) {
        error = "User ID is required.";
    } else if (value.length < 5 || value.length > 20) { // 5–20 per assignment
        error = "User ID must be 5–20 characters.";
    } else if (/^\d/.test(value)) {
        error = "User ID cannot start with a number.";
    } else if (!/^[A-Za-z0-9_-]+$/.test(value)) {
        error = "Only letters, digits, _ and - allowed.";
    }

    setError("uid-error", error);
    return error === "";
}

// wrapper to match MISSO’s name
function validateUid() {
    return validateUID();
}

// ---- Password ----
function validatePword() {
    const uid = document.getElementById("uid").value.trim();
    const pwEl = document.getElementById("pword");
    const pw = pwEl.value;
    let error = "";

    if (!pw) {
        error = "Password is required.";
    } else if (pw.length < 8) {
        error = "Password must be at least 8 characters.";
    } else if (!/[A-Z]/.test(pw)) {
        error = "Password must contain at least one uppercase letter.";
    } else if (!/[a-z]/.test(pw)) {
        error = "Password must contain at least one lowercase letter.";
    } else if (!/\d/.test(pw)) {
        error = "Password must contain at least one digit.";
    } else if (/\s/.test(pw) || /['"]/.test(pw)) {
        error = "No spaces or quotes allowed in password.";
    } else if (uid && pw.toLowerCase().includes(uid.toLowerCase())) {
        error = "Password must not contain your User ID.";
    }

    setError("pword1-error", error);

    // Clear any older multi-line hints
    const m1 = document.getElementById("msg1");
    const m2 = document.getElementById("msg2");
    const m3 = document.getElementById("msg3");
    const m4 = document.getElementById("msg4");
    if (m1) m1.innerHTML = "";
    if (m2) m2.innerHTML = "";
    if (m3) m3.innerHTML = "";
    if (m4) m4.innerHTML = "";

    return error === "";
}

// ---- Confirm password ----
function confirmPword() {
    const pw = document.getElementById("pword").value;
    const pw2 = document.getElementById("pword2").value;
    let error = "";

    if (!pw2) {
        error = "Please re-enter your password.";
    } else if (pw !== pw2) {
        error = "Passwords do not match.";
    }

    setError("pword2-error", error);
    return error === "";
}

// ---- Insurance optional fields ----
function validateInsNum() {
    const v = document.getElementById("insNum").value.trim();
    if (!v) {
        setError("insNum-error", "");
        return true;
    }
    if (!/^[A-Za-z0-9]{1,30}$/.test(v)) {
        setError("insNum-error", "Letters and digits only (max 30).");
        return false;
    }
    setError("insNum-error", "");
    return true;
}

function validateInsCarrier() {
    const v = document.getElementById("insCarrier").value.trim();
    if (!v) {
        setError("insCarrier-error", "");
        return true;
    }
    if (v.length > 30) {
        setError("insCarrier-error", "Carrier name must be 30 characters or less.");
        return false;
    }
    setError("insCarrier-error", "");
    return true;
}

// ---- Notes / Description ----
function validateDesc() {
    const v = document.getElementById("notes").value.trim();
    if (!v) {
        setError("notes-error", "Please describe symptoms or notes.");
        return false;
    } else if (v.length < 15) {
        setError("notes-error", "Please add a bit more detail (at least ~15 characters).");
        return false;
    }
    setError("notes-error", "");
    return true;
}

// ---- Radio groups ----
function validateInsurance() {
    const checked = document.querySelector('input[name="insurance"]:checked');
    if (!checked) {
        setError("insurance-error", "Please select your insurance status.");
        return false;
    }
    setError("insurance-error", "");
    return true;
}

function validateGender() {
    const checked = document.querySelector('input[name="pgender"]:checked');
    if (!checked) {
        setError("pgender-error", "Please select a gender option.");
        return false;
    }
    setError("pgender-error", "");
    return true;
}

function validateVaccinated() {
    const checked = document.querySelector('input[name="vaccinated"]:checked');
    if (!checked) {
        setError("vaccinated-error", "Please indicate if you are vaccinated.");
        return false;
    }
    setError("vaccinated-error", "");
    return true;
}

function validateContact() {
    const checked = document.querySelector('input[name="contact"]:checked');
    if (!checked) {
        setError("contact-error", "Please choose a preferred contact method.");
        return false;
    }
    setError("contact-error", "");
    return true;
}

// ---- Severity slider ----
function updateSeverityLabel() {
    const slider = document.getElementById("severity");
    const label = document.getElementById("severity-label");
    if (slider && label) {
        label.textContent = slider.value;
    }
}

// ================== VALIDATE EVERYTHING ==================

function validateEverything(skipAlert) {
    let valid = true;

    if (!validateFname()) valid = false;
    if (!validateMini()) valid = false;
    if (!validateLname()) valid = false;
    if (!validateDob()) valid = false;
    if (!validateSsn()) valid = false;
    if (!validateAddress1()) valid = false;
    if (!validateAddress2()) valid = false;
    if (!validateCity()) valid = false;
    if (!validateState()) valid = false;
    if (!validateZcode()) valid = false;
    if (!validateEmail()) valid = false;
    if (!validatePhone()) valid = false;
    if (!validateUid()) valid = false;
    if (!validatePword()) valid = false;
    if (!confirmPword()) valid = false;
    if (!validateInsNum()) valid = false;
    if (!validateInsCarrier()) valid = false;
    if (!validateDesc()) valid = false;

    // radio groups
    if (!validateInsurance()) valid = false;
    if (!validateGender()) valid = false;
    if (!validateVaccinated()) valid = false;
    if (!validateContact()) valid = false;

    if (valid) {
        document.getElementById("submit").disabled = false;
    } else {
        document.getElementById("submit").disabled = true;
        if (!skipAlert) {
            showAlert();
        }
    }

    return valid;
}

// ================== REVIEW & RESET ==================

function reviewInput() {
    const form = document.getElementById("patientForm");
    const data = new FormData(form);
    let html = "<h3>Review of Entered Data</h3><table class='output'>";

    data.forEach((value, key) => {
        html += "<tr class='output'><td class='outputdata'><strong>" + key +
                "</strong></td><td class='outputdata'>" + value + "</td></tr>";
    });
    html += "</table>";

    const block = document.getElementById("reviewBlock");
    if (block) {
        block.innerHTML = html;
        block.classList.remove("hidden");
    }

    const showInput = document.getElementById("showInput");
    if (showInput) {
        showInput.textContent = "";
    }
}

function startOver() {
    const form = document.getElementById("patientForm");
    if (form) {
        form.reset();
    }
    document.querySelectorAll(".error").forEach(span => (span.innerHTML = ""));
    const submitBtn = document.getElementById("submit");
    if (submitBtn) submitBtn.disabled = true;
    updateSeverityLabel();

    const block = document.getElementById("reviewBlock");
    if (block) {
        block.innerHTML = "";
        block.classList.add("hidden");
    }
    const showInput = document.getElementById("showInput");
    if (showInput) {
        showInput.textContent = "";
    }
}