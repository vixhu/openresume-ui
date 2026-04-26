// Setup utility to initialize the app with dummy data
export function setupDummyData() {
  // Set up dummy authentication token
  localStorage.setItem("access_token", "dummy_token_for_testing_" + Date.now());

  // Enable mock mode
  localStorage.setItem("MOCK_MODE", "true");

  // Set up dummy user data
  const dummyUser = {
    id: "user_123",
    email: "john.doe@example.com",
    firstName: "John",
    lastName: "Doe",
    verified: true,
  };
  localStorage.setItem("user", JSON.stringify(dummyUser));

  console.log("✅ Dummy data setup complete!");
  console.log("Access token:", localStorage.getItem("access_token"));
  console.log("Mock mode:", localStorage.getItem("MOCK_MODE"));
  console.log("Redirecting to dashboard...");

  // Redirect to dashboard
  window.location.href = "/dashboard";
}

// Auto-setup if flag is present
if (window.location.hash === "#auto-setup") {
  setupDummyData();
}
