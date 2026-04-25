const { defineConfig } = require('@vue/cli-service')
const TerserPlugin = require('terser-webpack-plugin')
const CompressionPlugin = require('compression-webpack-plugin')

module.exports = defineConfig({
  transpileDependencies: true,
  lintOnSave: false, // 关闭ESLint校验，解决你所有报错
  publicPath: './', // 打包后不空白
  outputDir: 'dist', // 输出文件夹（必须叫dist，方便打包APP）
  assetsDir: 'static',
  productionSourceMap: false,

  configureWebpack: {
    performance: { hints: false },
    optimization: {
      minimizer: [
        new TerserPlugin({
          terserOptions: {
            compress: {
              drop_console: true,
              drop_debugger: true
            }
          }
        })
      ]
    },
    plugins: [
      new CompressionPlugin({
        test: /\.(js|css|html|svg)$/,
        threshold: 8192,
        minRatio: 0.8
      })
    ]
  },

  css: {
    loaderOptions: {
      postcss: {
        postcssOptions: {
          plugins: [
            require('postcss-px-to-viewport')({
              viewportWidth: 750,
              unitPrecision: 2,
              viewportUnit: 'vw',
              minPixelValue: 1,
              mediaQuery: false
            })
          ]
        }
      }
    }
  }
})