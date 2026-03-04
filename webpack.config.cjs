const path = require('path')
const fs = require('fs')
const {
    CleanWebpackPlugin
} = require('clean-webpack-plugin')
const HtmlWebpackPlugin = require('html-webpack-plugin')
const MiniCssExtractPlugin = require('mini-css-extract-plugin')
const packageFile = require('./package.json')
const CleanCSS = require('clean-css')

class InlineAssetsPlugin {
    apply(compiler) {
        compiler.hooks.afterEmit.tap('InlineAssetsPlugin', (compilation) => {
            const htmlPath = path.resolve(__dirname, 'dist', 'd3-flamegraph-base.html')
            const jsPath = path.resolve(__dirname, 'dist', 'bundle.js')
            const cssPath = path.resolve(__dirname, 'dist', 'bundle.css')

            let html = fs.readFileSync(htmlPath, 'utf8')

            const jsContent = fs.readFileSync(jsPath, 'utf8')
            const cssContent = new CleanCSS({}).minify(fs.readFileSync(cssPath, 'utf8')).styles

            html = html.replace(
                /<script defer src="bundle\.js"><\/script>/,
                `<script>${jsContent}</script>`
            )
            html = html.replace(
                /<link href="bundle\.css" rel="stylesheet">/,
                `<style>${cssContent}</style>`
            )

            fs.writeFileSync(htmlPath, html)

            fs.unlinkSync(jsPath)
            fs.unlinkSync(cssPath)
        })
    }
}

module.exports = [{
    context: path.join(__dirname, 'src', 'base'),
    entry: './template.js',
    output: {
        path: path.resolve(__dirname, 'dist'),
        filename: 'bundle.js'
    },
    plugins: [
        new CleanWebpackPlugin({
            protectWebpackAssets: false,
            cleanOnceBeforeBuildPatterns: [],
            cleanAfterEveryBuildPatterns: ['bundle.js', 'bundle.css']
        }),
        new MiniCssExtractPlugin({
            filename: 'bundle.css'
        }),
        new HtmlWebpackPlugin({
            template: 'template.html',
            filename: 'd3-flamegraph-base.html',
            inject: 'head',
            meta: {
                template_version: packageFile.version
            },
            minify: false
        }),
        new InlineAssetsPlugin()
    ],
    module: {
        rules: [
            {
                test: /\.css$/i,
                use: [MiniCssExtractPlugin.loader, 'css-loader']
            }
        ]
    }
}]