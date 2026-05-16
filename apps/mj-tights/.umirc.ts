import { join } from 'path';
import { defineConfig } from 'umi';

export default defineConfig({
  nodeModulesTransform: {
    type: 'none',
  },
  antd: false,
  alias: {
    '@mjhcchbs/mj-ui': join(__dirname, '../../packages/mj-ui/dist/index.js'),
  },
  styles: [
    'antd/dist/reset.css',
    join(__dirname, '../../packages/mj-ui/dist/style.css'),
  ],
  routes: [{ path: '/', component: '@/pages/index' }],
  fastRefresh: {},
});
