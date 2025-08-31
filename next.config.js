const path = require("path");

module.exports = {
  reactStrictMode: true,
  images: {
    domains: ["localhost"],
  },
  webpack(config) {
    config.resolve.alias["@"]=path.join(__dirname);
    return config;
  },
};
