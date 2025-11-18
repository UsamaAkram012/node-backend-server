const express = require("express");
const bodyParser = require("body-parser");
const serverless = require("serverless-http");

const app = express();
app.use(bodyParser.json());

// --------------------
// CONFIGURE YOUR VERIFY TOKEN
// --------------------
const VERIFY_TOKEN = "mysecretverifytoken123";

// --------------------
// VERIFY WEBHOOK (GET)
// --------------------
app.get("/webhook", (req, res) => {
  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];

  if (mode && token) {
    if (mode === "subscribe" && token === VERIFY_TOKEN) {
      console.log("WEBHOOK VERIFIED SUCCESSFULLY");
      return res.status(200).send(challenge);
    } else {
      return res.sendStatus(403);
    }
  } else {
    return res.sendStatus(400);
  }
});

// --------------------
// HANDLE WEBHOOK EVENTS (POST)
// --------------------
app.post("/webhook", (req, res) => {
  console.log("🔔 Webhook Event Received");

  const body = req.body;

  if (body.object) {
    console.log(JSON.stringify(body, null, 2));

    // Must return 200 quickly (required by Meta)
    return res.status(200).send("EVENT_RECEIVED");
  } else {
    return res.sendStatus(404);
  }
});

// --------------------
// EXPORT FOR VERCEL
// --------------------
module.exports = serverless(app);
