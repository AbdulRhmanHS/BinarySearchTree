module.exports = {
  transform: {
    "^.+\\.[jt]sx?$": ["babel-jest", { sourceMaps: "inline" }],
  },
  transformIgnorePatterns: ["/node_modules/(?!(@babel|jest-)/)"],
  testEnvironment: "node",
};
