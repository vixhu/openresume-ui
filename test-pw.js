async function test() {
  const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJzYW5qdWFyeWF3ZWRkaW5nMDAxQGdtYWlsLmNvbSIsImV4cCI6MTc3NzU1Njg4NH0.a2ikXrLfKufkrFl3gwDUnsnGtuE8flh5m4etnk0toqU";
  try {
    const res = await fetch(`http://localhost:8000/auth/verify-email?token=${token}`, {
      method: "POST",
    });
    console.log(res.status, await res.text());
  } catch (e) {
    console.error(e);
  }
}
test();
