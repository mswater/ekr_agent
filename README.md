# vue3-vite-ts-naiveui-pinia-template

This template should help get you started developing with Vue 3 in Vite.

## 开发环境安装

Node 16.18.1

pnpm 7.32.0（最新为 8.x，lock 文件格式与 7.x 有较大差别）

[VSCode](https://code.visualstudio.com/) + [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur) + [TypeScript Vue Plugin (Volar)](https://marketplace.visualstudio.com/items?itemName=Vue.vscode-typescript-vue-plugin).

## Vite 自定义配置

See [Vite Configuration Reference](https://vitejs.dev/config/).

## 项目安装

```sh
pnpm install
```

### 开发环境编译及热重载

```sh
pnpm run dev
```

### 类型检查、编译和压缩以用于生产

- 测试环境打包命令

  ```sh
  pnpm run build:test
  ```

- 预发布环境打包命令

  ```sh
  pnpm run build:stage
  ```

- 生产环境打包命令

  ```sh
  pnpm run build
  ```

### 执行单元测试 [Vitest](https://vitest.dev/)

```sh
pnpm run test:unit
```

### [ESLint](https://eslint.org/)代码风格检查

```sh
pnpm run lint
```

## 项目目录说明

```doc
|-- vue3-vite-ts-naiveui-pinia-template
    |-- .editorconfig
    |-- .env.development                    // 开发环境配置
    |-- .env.production                     // 生产环境配置
    |-- .eslintrc-auto-import.json
    |-- .eslintrc.cjs
    |-- .gitignore
    |-- .prettierrc.json
    |-- auto-imports.d.ts
    |-- commitlint.config.js
    |-- env.d.ts
    |-- index.html
    |-- LICENSE
    |-- package.json
    |-- pnpm-lock.yaml
    |-- README.md
    |-- tsconfig.app.json
    |-- tsconfig.config.json
    |-- tsconfig.json
    |-- tsconfig.vitest.json
    |-- vite.config.ts                      // vite配置文件
    |-- .husky                              // git提交校验
    |   |-- commit-msg
    |   |-- pre-commit
    |   |-- _
    |       |-- .gitignore
    |       |-- husky.sh
    |-- build                               // 打包相关配置
    |   |-- vite
    |       |-- proxy.ts
    |-- public                              // 公共目录
    |   |-- favicon.ico
    |-- src                                 // 资源目录页面组件等
        |-- App.vue                         // 根组件
        |-- main.ts                         // 入口
        |-- api                             // api目录
        |   |-- TestApi.ts
        |-- assets                          // 资源图片、基本样式文件、图标等
        |   |-- images
        |   |   |-- logo.png
        |   |-- styles
        |       |-- base.less
        |       |-- main.less
        |       |-- var.less
        |-- components                      // 通用组件
        |   |-- icons
        |   |-- __tests__
        |       |-- HelloWorld.spec.ts
        |-- config                          // 配置常量：标题名称、copyright等
        |   |-- index.ts
        |-- layout                          // 页面布局组件
        |   |-- index.ts
        |   |-- index.vue
        |   |-- components
        |       |-- Footer
        |       |   |-- index.vue
        |       |-- Header
        |       |   |-- index.vue
        |       |-- Logo
        |       |   |-- index.vue
        |       |-- Main
        |           |-- index.vue
        |-- plugins                         // 插件目录
        |   |-- index.ts
        |   |-- naive.ts
        |   |-- naiveDiscreteApi.ts
        |-- router                          // vue-router目录
        |   |-- constant.ts
        |   |-- index.ts
        |   |-- router-guard.ts             // 路由守卫：权限控制、路由初始化等
        |   |-- modules
        |       |-- search.route.ts         // 组件命名以*.route.ts结尾
        |-- stores                          // Pinia状态管理目录
        |   |-- counter.ts
        |-- utils                           // 工具文件目录
        |   |-- http                        // 接口请求相关目录
        |       |-- BaseAPI.ts
        |       |-- httpEnum.ts
        |       |-- request.ts
        |       |-- types.ts
        |-- views                           // 业务页面目录
            |-- home
            |   |-- index.vue
            |-- search-view
                |-- index.vue
```
