/* =========================================================
   StageFitness - main script (EXTERNAL JAVASCRIPT)
   Every page loads this file with:
   <script src="js/main.js"></script>

   Add the code from the lab manual under the matching heading.
   ========================================================= */

// ---------- 1. Put the current year in the footer ----------
// STEP 26
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// ---------- 2. Mobile menu: show/hide the links ----------
// STEP 27
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("open");
  });
}

// ---------- 3. Greeting that depends on the time of day (Home page) ----------
// STEP 28
const heroEyebrow = document.querySelector(".hero .eyebrow");
if (heroEyebrow) {
  const hour = new Date().getHours();
  let greeting = "Welcome, Comrade!";
  if (hour < 12) {
    greeting = "Good Morning, Comrade!";
  } else if (hour < 17) {
    greeting = "Good Afternoon, Comrade!";
  } else {
    greeting = "Good Evening, Comrade!";
  }
  heroEyebrow.textContent = greeting;
}

// ---------- 4. Membership form: show a thank-you message (Membership page) ----------
// STEP 29
const membershipForm = document.getElementById("membership-form");
const formMessage = document.getElementById("form-message");

if (membershipForm && formMessage) {
  membershipForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const fullName = document.getElementById("full-name")?.value.trim() || "";
    const email = document.getElementById("email")?.value.trim() || "";
    const phone = document.getElementById("phone")?.value.trim() || "";
    const category = document.getElementById("category")?.value || "";
    const selectedPlan = membershipForm.querySelector('input[name="plan"]:checked');

    formMessage.hidden = false;
    formMessage.classList.remove("success", "error");

    if (!fullName || !email || !phone || !category || !selectedPlan) {
      formMessage.classList.add("error");
      formMessage.textContent =
        "Please complete your name, email, phone number, member category, and preferred plan.";
      return;
    }

    formMessage.classList.add("success");
    formMessage.textContent =
      "Thank you, " +
      fullName +
      "! Your " +
      selectedPlan.value +
      " membership request has been received. We will contact you at " +
      email +
      " or " +
      phone +
      ".";
  });

  membershipForm.addEventListener("reset", function () {
    formMessage.hidden = true;
    formMessage.textContent = "";
    formMessage.classList.remove("success", "error");
  });
}
