// Public app config read from Vercel environment variables.
// The WalletConnect (Reown) Project ID is not a secret, so it is safe to return.
module.exports = (req, res) => {
  res.setHeader("Cache-Control", "public, max-age=300");
  res.status(200).json({ wc: process.env.WC_PROJECT_ID || "" });
};
