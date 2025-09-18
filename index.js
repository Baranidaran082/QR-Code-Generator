import express from "express";
import bodyParser from "body-parser";
import qr from "qrcode";
import { dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const app = express();
const port = 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));

// Serve HTML file
// app.get("/", (req, res) => {
//   res.sendFile(__dirname + "/index.html");
// });

//or

app.use(express.static("public")); // <-- important

// Function to validate URL
function isValidUrl(string) {
  try {
    new URL(string); // built-in Node.js URL validation
    return true;
  } catch (_) {
    return false;
  }
}

// POST route to generate QR
app.post("/generate", async (req, res) => {
  const url = req.body.url;
  if (!url) return res.send(" URL is required!");
  if (!isValidUrl(url)) return res.send(" Please enter a valid URL (e.g. https://google.com)");


  try {
    const qrImage = await qr.toDataURL(url);
        res.send(`
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>QR Code</title>
        <link rel="stylesheet" href="/style.css" /> <!-- link your CSS -->
      </head>
      <body>
        <div class="container">
          <h1>Here is your QR Code</h1>
          <div class="qr-output">
            <img src="${qrImage}" alt="QR Code" />
          </div>
          <br>
          <a href="/">Go Back</a>
        </div>
      </body>
      </html>
    `);
  } catch (err) {
    res.send("Error generating QR Code");
  }
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
