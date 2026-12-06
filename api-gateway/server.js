const express = require("express");

const app = express();

// Middleware
app.use(express.json());

// Test Route
app.get("/", (req, res) => {
  res.send("API Gateway is Running!");
});

// User Service Communication
app.use("/api/users", async (req, res) => {
  try {
    const response = await fetch(
      `http://localhost:3001${req.originalUrl}`,
      {
        method: req.method,
        headers: {
          "Content-Type": "application/json",
        },
        body: ["GET", "HEAD"].includes(req.method)
          ? undefined
          : JSON.stringify(req.body),
      }
    );

    const data = await response.json();

    res.status(response.status).json(data);

  } catch (error) {
    res.status(500).json({
      message: "User Service Error",
      error: error.message,
    });
  }
});

// Server
const PORT = 3000;


//
app.use("/api/products", async (req, res) => {
    try {
        const response = await fetch(
            `http://localhost:3002${req.originalUrl}`,
            {
                method: req.method,
                headers: {
                    "Content-Type": "application/json"
                },
                body: ["GET", "HEAD"].includes(req.method)
                    ? undefined
                    : JSON.stringify(req.body)
            }
        );

        const data = await response.json();

        res.status(response.status).json(data);

    } catch (error) {
        res.status(500).json({
            message: "Product Service Error",
            error: error.message
        });
    }
});


//
// Order Service Communication
app.use("/api/orders", async (req, res) => {
    try {
        const response = await fetch(
            `http://localhost:3003${req.originalUrl}`,
            {
                method: req.method,
                headers: {
                    "Content-Type": "application/json"
                },
                body: ["GET", "HEAD"].includes(req.method)
                    ? undefined
                    : JSON.stringify(req.body)
            }
        );

        const data = await response.json();

        res.status(response.status).json(data);

    } catch (error) {
        res.status(500).json({
            message: "Order Service Error",
            error: error.message
        });
    }
});

app.listen(PORT, () => {
  console.log(`API Gateway running on port ${PORT}`);
});