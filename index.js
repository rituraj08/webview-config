// index.js
import express from "express";

const app = express();

app.get("/config", (req, res) => {
  res.json({
    WEBVIEW_URL: "https://www.americangreetings.com/"
  });
});

app.listen(3000);