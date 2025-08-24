const express = require("express");
const router = express.Router();
const { checkDomainAge } = require("../services/whoisService");

// GET /whois/check?domain=example.com
router.get("/check", async (req, res) => {
  const { domain } = req.query;
  if (!domain) {
    return res.status(400).json({ error: "Domain is required" });
  }

  const result = await checkDomainAge(domain);
  res.json(result);
});

module.exports = router;
