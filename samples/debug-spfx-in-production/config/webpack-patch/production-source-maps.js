// Builds private source maps for the production bundle (heft build --production / npm run build).
// 'hidden-source-map' writes .map files but no sourceMappingURL comment, so browsers never fetch them.
const path = require('path');

module.exports = function (webpackConfig) {
  if (webpackConfig.mode !== 'production') {
    return webpackConfig; // heft start already builds full source maps
  }

  webpackConfig.devtool = 'hidden-source-map';

  // The SPFx minifier is created with sourceMap: false in production; recreate it with source maps on.
  webpackConfig.optimization.minimizer = webpackConfig.optimization.minimizer.map((minimizer) =>
    minimizer.minifier ? new minimizer.constructor({ minifier: minimizer.minifier, sourceMap: true }) : minimizer
  );

  // Follow the TypeScript maps in lib/ so the .map points at the original .ts/.tsx files.
  const spfxPlugins = path.dirname(require.resolve('@microsoft/spfx-heft-plugins/package.json'));
  webpackConfig.module.rules.push({
    test: /\.js$/,
    enforce: 'pre',
    exclude: /node_modules/,
    use: require.resolve('source-map-loader', { paths: [spfxPlugins] })
  });

  return webpackConfig;
};
