export const site = {
  name: "Yusuf Ökmen",
  email: "yusufokkmen@gmail.com",
  github: "https://github.com/YusufOkmen",
  linkedin: "https://www.linkedin.com/in/yusuf-okmen/",
  // Vercel sets this variable on deploy. Replace it if you add your own domain.
  url: process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000",
};
