const express = require('express');
const cors = require('cors');
const helmet = require('helmet');

const app = express();
const PORT = process.env.PORT || 8080;

// Hardened production header injection
app.use(helmet());

// Cross-Origin Resource Isolation 
const allowedOrigins = ['https://www.inspireconsultancy.com', 'https://inspireconsultancy.com', 'http://localhost:3000'];
app.use(cors({
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error('Transaction rejected under DPDP Security Boundaries.'));
    }
  }
}));

app.use(express.json());

// Secure Mandate Ingestion Intake Handler
app.post('/v1/secure-briefing', (req, res) => {
  const { name, company, nature, message } = req.body;

  // Structural validation array parsing
  if (!name || !company || !nature || !message) {
    return res.status(400).json({ error: 'Data minimization validation failed. Empty parameter fields detected.' });
  }

  try {
    // Pure Transit Memory Matrix Execution
    console.log(`[DPDP SECURE TRANSACTION LOG] Validated enterprise brief from ${name} of ${company}.`);
    
    // Developer Integration Hook: Add your secure SMTP mailer logic 
    // or internal enterprise pipeline alerts here. Do not cache raw client
    // inputs in public-facing file structures.

    return res.status(200).json({ status: 'ACCEPTED', clearance: true });
  } catch (error) {
    return res.status(500).json({ error: 'Internal system fault detected during parsing.' });
  }
});

app.listen(PORT, () => {
  console.log(`[SECURE APP DESK INITIALIZED] Running on active port gateway ${PORT}`);
});