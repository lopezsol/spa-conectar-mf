const singleSpaAngularWebpack =
  require("single-spa-angular/lib/webpack").default;

module.exports = (config, options) => {
  config.externals = ["@app/utility"];
  const singleSpaWebpackConfig = singleSpaAngularWebpack(config, options);

  // singleSpaWebpackConfig.externals = [
  //   ...(singleSpaWebpackConfig.externals || []),
  //   "@app/utility"
  // ];

  return singleSpaWebpackConfig;
};
