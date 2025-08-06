/*
 * @Description: 项目配置
 * @Author: Chen Fengtao
 * @Date: 2023-02-09 10:22:09
 * @LastEditors: Chen Fengtao
 * @LastEditTime: 2025-07-11 14:45:59
 * @LastEditors: Chen Fengtao
 * @LastEditTime: 2025-05-22 16:14:53
 */
import type { ConfigEnv } from 'vite'

import { fileURLToPath, URL } from 'node:url'
import path from 'path'

import vue from '@vitejs/plugin-vue'
import { defineConfig, loadEnv, type PluginOption } from 'vite'

import { visualizer } from 'rollup-plugin-visualizer'
import AutoImport from 'unplugin-auto-import/vite'
import viteCompression from 'vite-plugin-compression'
import { createProxy } from './build/vite/proxy'

// https://vitejs.dev/config/
export default ({ mode }: ConfigEnv) => {
  const __DEV__ = mode === 'development'
  const __SOURCEMAP_ = mode === 'staging' || mode === 'testing'
  const env = loadEnv(mode, process.cwd())
  // 测试地址列表
  const list = [
    {
      prefix: env.VITE_BASE_URL, // 业务通用前缀
      // target: 'http://10.31.68.32:8899',
      target: 'http://test.cnki.net:8805/ptaapi',
    },
    {
      prefix: env.VITE_USER_BASE_URL, // 用户接口前缀
      // target: 'http://10.31.68.32:8898',
      target: 'http://test.cnki.net:8805/ptaapi', // 用户接口服务地址
    },
    {
      prefix: env.VITE_KC_USER_BASE_URL, // 科创用户接口前缀
      target: 'http://test.cnki.net:8100/api', // 用户接口服务地址
    },
    {
      prefix: '/gptchat', // 用户接口前缀
      target: 'https://kjqytest.cnki.net/gptchat',
    },
    {
      prefix: env.VITE_KC_BASE_URL, // 科创接口前缀
      target: 'http://test.cnki.net:8100/api',
    },
    {
      prefix: env.VITE_EDU_BASE_URL, // 高校版接口前缀
      target: 'http://192.168.4.134:8491',
    },
    {
      prefix: '/agent-api',
      target: 'http://10.31.68.21:32153/v1',
    },
  ]

  return defineConfig({
    base: env.VITE_PUBLIC_PATH, // 打包路径
    plugins: [
      vue(),
      AutoImport({
        imports: [
          'vue',
          'vue-router',
          'pinia',
          {
            'naive-ui': ['useDialog', 'useMessage', 'useNotification', 'useLoadingBar'],
          },
        ],
        dts: './auto-imports.d.ts',
        eslintrc: {
          enabled: true,
        },
      }),
      // gzip压缩 生产环境生成 .gz 文件
      viteCompression({
        verbose: true,
        disable: false,
        threshold: 10240,
        algorithm: 'gzip',
        ext: '.gz',
      }),
      visualizer({
        emitFile: false,
        filename: 'stats.html', //分析图生成的文件名
        open: false, //如果存在本地服务端口，将在打包后自动展示
        gzipSize: true, // 搜集gzip压缩包的大小到图表
        brotliSize: true, // 搜集brotli压缩包的大小到图表
        sourcemap: true, // 使用sourcemap计算大小
      }) as PluginOption,
    ],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    optimizeDeps: {
      include: ['jquery'],
    },
    //启动服务配置
    server: {
      host: 'ekr.cnki.net',
      port: 9090,
      open: true,
      https: false,
      // 反向代理
      proxy: createProxy(list),
    },
    css: {
      preprocessorOptions: {
        less: {
          modifyVars: {},
          javascriptEnabled: true,
          additionalData: `@import "src/assets/styles/var.less";`,
        },
      },
      postcss: {
        plugins: [
          require('postcss-pxtorem')({
            rootValue: 16,
            propList: ['*'],
            unitPrecision: 5,
            selectorBlackList: [/__border$/g, '.wps-import-file', '.wps-import-file-btn'],
            replace: true,
            mediaQuery: false,
            minPixelValue: 3,
          }),
        ],
      },
    },
    // 生产环境打包配置
    build: {
      assetsDir: 'static',
      sourcemap: __SOURCEMAP_,
      rollupOptions: {
        input: path.resolve(__dirname, 'index.html'),
        output: {
          manualChunks: {
            vender: ['vue', 'vue-router', 'pinia', 'd3'],
            echarts: ['echarts'],
            naiveui: ['naive-ui'],
            markdown: ['markdown-it'],
            jquery: ['jquery'],
            mathjax: ['mathjax'],
            highlight: ['highlight.js'],
            wangEidt: ['@wangeditor/editor', '@wangeditor/editor-for-vue'],
          },
          entryFileNames: `static/app.[hash].js`,
          chunkFileNames: `static/[name].[hash].js`,
          assetFileNames: `static/[name].[hash].[ext]`,
        },
      },
      cssCodeSplit: false,
    },
    //去除 console debugger
    esbuild: __DEV__ ? {} : { drop: ['debugger', 'console'] },
  })
}
