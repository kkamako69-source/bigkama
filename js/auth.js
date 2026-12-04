/**
 * Legacy Punchi Battle server authentication — permanently disabled.
 * This repository is an archive. Do not collect real credentials here.
 * Use the production Supabase Auth implementation in the punchi-battle repository.
 */
const express = require("express");
const router = express.Router();

function legacyAuthDisabled(_req, res) {
  return res.status(410).json({
    error: "legacy_auth_disabled",
    message: "Cette ancienne authentification est désactivée. Utilise le site principal Punchi Battle."
  });
}

// Fail closed for every legacy authentication endpoint.
router.all("*", legacyAuthDisabled);

module.exports = router;
