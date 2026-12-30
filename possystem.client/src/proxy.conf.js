const { env } = require('process');

const target = env["services__possystem-server__https__0"] ?? 'https://localhost:7222';

const PROXY_CONFIG = [
  {
    context: [
      "/Login",
      "/Authorize",
      "/UserProfile",
    ],
    target,
    secure: false
  }
]

module.exports = PROXY_CONFIG;
