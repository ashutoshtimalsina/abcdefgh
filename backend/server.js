const http = require("http");

const server = http.createServer((req, res) => {
  // Allow frontend to connect (CORS)
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Content-Type", "application/json");

  if (req.url === "/api/hello") {
    res.end(JSON.stringify({ message: "Connected! Data from Backend 🎉" }));
  } else {
    res.end(JSON.stringify({ status: "Backend is running" }));
  }
});

server.listen(5000, () => console.log("Backend running on port 5000"));

