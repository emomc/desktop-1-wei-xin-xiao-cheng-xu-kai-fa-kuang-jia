# 微信小程序开发框架

这是一个轻量的原生微信小程序起步框架，适合先把页面、组件、接口封装和环境配置跑通，再逐步接入真实业务。

## 快速开始

1. 打开微信开发者工具。
2. 选择“导入项目”。
3. 项目目录选择当前文件夹。
4. 如果已有小程序 AppID，请替换 `project.config.json` 里的 `appid`。
5. 编译运行。

## 目录结构

```text
.
├── miniprogram
│   ├── app.js                # 小程序入口
│   ├── app.json              # 全局页面、窗口、tabBar 配置
│   ├── app.wxss              # 全局样式
│   ├── sitemap.json          # 搜索收录配置
│   ├── components            # 可复用组件
│   ├── config                # 环境配置
│   ├── pages                 # 页面
│   ├── services              # 业务接口模块
│   └── utils                 # 通用工具
├── scripts
│   └── check-json.js         # JSON 配置校验
├── package.json
└── project.config.json       # 微信开发者工具项目配置
```

## 推荐开发方式

- 页面只处理视图状态和用户交互。
- 接口统一放在 `miniprogram/services`。
- 网络请求统一通过 `miniprogram/utils/request.js`。
- 环境地址统一维护在 `miniprogram/config/env.js`。
- 通用 UI 抽成 `miniprogram/components`。

## 可用脚本

```bash
npm run check:json
```

该脚本会检查项目中的 JSON 文件是否格式正确。
