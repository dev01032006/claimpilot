async function testClaim() {
  try {
    const response = await fetch("http://localhost:5000/api/claims", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        productName: "Samsung Galaxy M34",
        brand: "Samsung",
        issueDescription: "Phone is not charging properly.",
        issueCategory: "Hardware"
      })
    });

    const data = await response.json();
    console.log("Response:", data);
  } catch (error) {
    console.error("Error:", error.message);
  }
}

testClaim();