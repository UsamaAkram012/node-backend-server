// --------------------
// IMPORTS
// --------------------
import { json } from "micro"; // To parse JSON payloads

// --------------------
// CONFIGURE YOUR VERIFY TOKEN
// --------------------
const VERIFY_TOKEN = "mysecretverifytoken123";

// --------------------
// SERVERLESS FUNCTION EXPORT
// --------------------
export default async function handler(req, res) {
  // Parse JSON body (for POST requests)
  let body = {};
  if (req.method === "POST") {
    try {
      body = await json(req);
    } catch (err) {
      console.error("Error parsing JSON:", err);
      return res.status(400).send("Invalid JSON");
    }
  }

  // --------------------
  // VERIFY WEBHOOK (GET)
  // --------------------
  if (req.method === "GET") {
    const mode = req.query["hub.mode"];
    const token = req.query["hub.verify_token"];
    const challenge = req.query["hub.challenge"];

    if (mode && token) {
      if (mode === "subscribe" && token === VERIFY_TOKEN) {
        console.log("WEBHOOK VERIFIED SUCCESSFULLY");
        return res.status(200).send(challenge);
      } else {
        return res.status(403).send("Forbidden");
      }
    } else {
      return res.status(400).send("Bad Request");
    }
  }

  // --------------------
  // HANDLE WEBHOOK EVENTS (POST)
  // --------------------
  else if (req.method === "POST") {
    console.log("🔔 Webhook Event Received");

    if (body.object) {
      console.log(JSON.stringify(body, null, 2));

      // Must return 200 quickly (required by Meta)
      return res.status(200).send("EVENT_RECEIVED");
    } else {
      return res.status(404).send("Not Found");
    }
  }

  // --------------------
  // METHOD NOT ALLOWED
  // --------------------
  else {
    return res.status(405).send("Method Not Allowed");
  }
}
