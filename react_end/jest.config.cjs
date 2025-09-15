module.exports = {
  transform: {
    "^.+\\.[jt]sx?$": "babel-jest",
  },
  testEnvironment: "jsdom",
reporters:[
  "default",
[
  "jest-html-reporter",
  {
    pageTitle:"Test Report",
    outputPath:"reports/test-report.html"
  }
]
]
};


