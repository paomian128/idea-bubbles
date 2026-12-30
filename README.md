# 灵感泡泡

免注册的单页创意墙。填写昵称即可发布，最早的想法排在前面。昵称未经身份验证。

## 运行

安装 Node.js 24，在项目目录执行 `npm run dev`，打开 http://localhost:3000 。无需安装依赖。数据保存在 ideas.sqlite。

## 部署

使用支持 Node.js 24 的服务器，启动命令为 `npm run dev`，通过 PORT 设置端口。请使用持久磁盘保存数据库，并配置 HTTPS 和请求频率限制。GitHub Pages 无法单独运行留言接口。

## 许可证

本项目采用 [MIT 许可证](LICENSE)。
