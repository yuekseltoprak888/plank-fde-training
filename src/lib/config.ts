// The only module that reads process.env. Vercel sets both variables; the
// fallbacks apply on a local machine.
export const config = {
  environment: process.env.VERCEL_ENV || "development",
  commit: process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) || "local",
};
