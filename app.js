const SUPABASE_URL = "https://okvaxyncbnmxonznodzj.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9rdmF4eW5jYm5teG9uem5vZHpqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg5MDc2MTksImV4cCI6MjA5NDQ4MzYxOX0.KaVk1hxwgT9Q86v_RD7SNUroHPGfgNdtXxaanso-tzE";

const client = supabase.createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
);

const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");
const signupBtn = document.getElementById("signupBtn");

// Check existing session
async function checkSession() {

  const {
    data: { session }
  } = await client.auth.getSession();

  if (session) {
    openDashboard();
  }
}

checkSession();

// Find HTML file inside dashboard folder
async function openDashboard() {

  try {

    const response = await fetch("dashboard/");

    const html = await response.text();

    // Find all .html files
    const matches = [
      ...html.matchAll(/href="([^"]+\.html)"/gi)
    ];

    if (!matches.length) {
      message.innerText = "Dashboard file not found";
      return;
    }

    // Get first html file
    const dashboardFile = matches[0][1];

    // Redirect user
    window.location.href =
  dashboardFile.replace(/^\/+/, "");

  } catch (err) {

    console.error(err);

    message.innerText =
      "Unable to open dashboard";
  }
}

// Login
loginForm.addEventListener(
  "submit",
  async (e) => {

    e.preventDefault();

    const email =
      document.getElementById("email").value;

    const password =
      document.getElementById("password").value;

    message.innerText = "Logging in...";

    const { error } =
      await client.auth.signInWithPassword({
        email,
        password,
      });

    if (error) {
      message.innerText = error.message;
      return;
    }

    message.innerText =
      "Login successful";

    // Open dashboard automatically
    openDashboard();
  }
);

// Signup
signupBtn.addEventListener(
  "click",
  async () => {

    const email =
      document.getElementById("email").value;

    const password =
      document.getElementById("password").value;

    if (!email || !password) {

      message.innerText =
        "Enter email and password";

      return;
    }

    message.innerText =
      "Creating account...";

    const { error } =
      await client.auth.signUp({
        email,
        password,
      });

    if (error) {

      message.innerText =
        error.message;

      return;
    }

    message.innerText =
      "Account created successfully";
  }
);