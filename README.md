# mj-monorepo

pnpm monorepo：`@mjhcchbs/mj-ui` 组件库 + `mj-tights` / `mj-optimistic` 两个 Umi 3 中台应用。

## 技术栈

| 包 | 说明 |
| --- | --- |
| `@mjhcchbs/mj-ui` | React 17 + antd 5 薄封装组件库（npm 发布） |
| `mj-tights` | Umi 3 中台 Web（私有） |
| `mj-optimistic` | Umi 3 中台 Web（私有） |

- Node **20**、pnpm **9.x**（见 `.nvmrc` / `packageManager`）
- License: **MIT**

## 目录结构

```text
mj-monorepo/
├── apps/
│   ├── mj-tights/
│   └── mj-optimistic/
├── packages/
│   └── mj-ui/          # @mjhcchbs/mj-ui
├── .changeset/
└── .github/workflows/
```

> **Note:** Umi 3 使用 Webpack 4，在 Node 17+ 需 `NODE_OPTIONS=--openssl-legacy-provider`（已写入应用 scripts 与 CI）。

## 本地开发

```bash
# 安装依赖
pnpm install

# 构建组件库（应用 dev 前会自动 prebuild）
pnpm --filter @mjhcchbs/mj-ui build

# 启动应用
pnpm dev:tights
pnpm dev:optimistic

# 构建全部
pnpm build
```

## Monorepo 内引用说明

Umi 3（Webpack 4）无法直接消费库的 ESM 产物，因此两个应用在 `.umirc.ts` 里通过 **alias 指向 `packages/mj-ui/dist/index.js`（CJS）**。对外发布到 npm 后，其他项目按下方正常安装即可（Modern bundler 可走 ESM）。

## 使用 @mjhcchbs/mj-ui

### 安装（外部项目）

```bash
pnpm add @mjhcchbs/mj-ui antd react react-dom
```

### 引入样式与组件

应用侧需自行引入 **antd reset** 与 **mj-ui token 样式**：

```ts
// .umirc.ts 示例
export default {
  styles: [
    'antd/dist/reset.css',
    '@mjhcchbs/mj-ui/dist/style.css',
  ],
};
```

```tsx
import { Button } from '@mjhcchbs/mj-ui';

export default () => <Button type="primary">OK</Button>;
```

设计 Token（`dist/style.css`）：

```css
:root {
  --mj-color-primary: #1677ff;
}
```

### Peer dependencies

| 包 | 版本 |
| --- | --- |
| `react` | `^17.0.0` |
| `react-dom` | `^17.0.0` |
| `antd` | `^5.0.0` |

## 发布流程（Changesets）

1. 在功能分支添加 changeset：`pnpm changeset`
2. 合并到 `main` → **CI 仅 build**，不发布
3. 将 `main` 合并到 `release` → **自动 version commit + npm publish**

### GitHub Secrets

| Secret | 用途 |
| --- | --- |
| `NPM_TOKEN` | 发布 `@mjhcchbs/mj-ui` 到 npm |
| `GITHUB_TOKEN` | 默认提供，用于 push version commit（需 Actions write 权限） |

### 分支约定

- `main`：日常开发，触发 CI build
- `release`：发版分支，触发 version + publish

## 仓库

- Git: `git@github.com:mjhcc365/mj-monorepo.git`
- npm: `@mjhcchbs/mj-ui`
