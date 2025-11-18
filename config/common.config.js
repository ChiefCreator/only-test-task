import ReactRefreshWebpackPlugin from "@pmmmwh/react-refresh-webpack-plugin";
import FaviconsWebpackPlugin from "favicons-webpack-plugin";
import FileManagerPlugin from "filemanager-webpack-plugin";
import HtmlWebpackPlugin from "html-webpack-plugin";
import MiniCssExtractPlugin from "mini-css-extract-plugin";
import path from "path";
import webpack from "webpack";

import { PATHS } from "./paths.js";

const GLOBAL_SCSS_IMPORTS = `
  @use "@/assets/styles/_mixin.scss" as *;
  @use "@/assets/styles/_breakpoints.scss" as *;
`;

const plugins = [
  new FileManagerPlugin({
    events: {
      onStart: {
        delete: [PATHS.build.dir],
      },
      onEnd: {
        copy: [
          {
            source: PATHS.static.dir,
            destination: PATHS.build.dir,
          },
        ],
      },
    },
  }),
  new HtmlWebpackPlugin({
    template: path.join(PATHS.public.dir, "index.html"),
    filename: "index.html",
  }),
  new FaviconsWebpackPlugin({
    logo: path.resolve(PATHS.public.dir, "favicon.svg"),
    prefix: "/favicons/",
    outputPath: path.resolve(PATHS.build.dir, "favicons"),
    mode: "webapp",
    inject: (htmlPlugin) => path.basename(htmlPlugin.options.filename) === "index.html",
    favicons: {
      icons: {
        appleIcon: false,
        appleStartup: false,
        android: false,
        favicons: true,
        coast: false,
        firefox: false,
        windows: false,
        yandex: false,
      },
    },
    cache: false,
  }),
  new webpack.HotModuleReplacementPlugin(),
];

if (process.env.SERVE) {
  plugins.push(new ReactRefreshWebpackPlugin());
}

const devServer = {
  historyApiFallback: true,
  open: true,
  compress: true,
  allowedHosts: "all",
  hot: true,
  client: {
    overlay: {
      errors: true,
      warnings: true,
    },
    progress: true,
  },

  port: 3000,
  devMiddleware: {
    writeToDisk: true,
  },
  static: [
    {
      directory: PATHS.build.faviconsDir,
    },
  ],
};

export default {
  devServer,
  plugins,
  entry: PATHS.src.indexFile,
  output: {
    path: PATHS.build.dir,
    publicPath: "/",
  },
  performance: {
    hints: false,
  },
  resolve: {
    extensions: [".tsx", ".ts", ".js"],
    alias: {
      "@": PATHS.src.dir,
    },
  },
  module: {
    strictExportPresence: true,
    rules: [
      {
        test: /\.[jt]sx?$/,
        exclude: /node_modules/,
        use: {
          loader: "babel-loader",
          options: {
            cacheDirectory: true,
          },
        },
      },
      {
        test: /\.(html)$/,
        use: ["html-loader"]
      },
      {
        test: /\.module\.(s[ac]ss|css)$/i,
        use: [
          MiniCssExtractPlugin.loader,
          {
            loader: "css-loader",
            options: {
              esModule: true,
              modules: {
                localIdentName: "[name]__[local]__[hash:base64:5]",
              },
            },
          },
          {
            loader: "postcss-loader",
            options: {
              postcssOptions: {
                plugins: [
                  [
                    "postcss-preset-env",
                  ],
                ],
              },
            },
          },
          {
            loader: "sass-loader",
            options: {
              sassOptions: {
                includePaths: [PATHS.src.dir],
              },
              additionalData: GLOBAL_SCSS_IMPORTS,
            }
          },
        ],
      },
      {
        test: /\.(s[ac]ss|css)$/i,
        exclude: /\.module\.(s[ac]ss|css)$/i,
        use: [
          MiniCssExtractPlugin.loader,
          "css-loader",
          {
            loader: "postcss-loader",
            options: {
              postcssOptions: {
                plugins: [["postcss-preset-env"]],
              },
            },
          },
          {
            loader: "sass-loader",
            options: {
              sassOptions: {
                includePaths: [PATHS.src.dir],
              },
              additionalData: GLOBAL_SCSS_IMPORTS,
            }
          },
        ],
      },
      {
        test: /\.(png|jpe?g|gif|svg|webp|ico)$/i,
        type: "asset/resource",
        generator: {
          filename: "assets/img/[hash][ext]",
        },
      },
      {
        test: /\.(woff2?|eot|ttf|otf)$/i,
        exclude: /node_modules/,
        type: "asset/resource",
        generator: {
          filename: "assets/fonts/[hash][ext]",
        },
      },
    ],
  },
};