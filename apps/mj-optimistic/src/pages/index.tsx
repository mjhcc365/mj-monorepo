import React from 'react';
import { Typography } from 'antd';
import { Button } from '@mjhcchbs/mj-ui';

export default function HomePage() {
  return (
    <main style={{ padding: 48 }}>
      <Typography.Title level={2}>MJ Optimistic</Typography.Title>
      <Typography.Paragraph type="secondary">
        中台 Web 应用 · Umi 3 + React 17 + antd 5
      </Typography.Paragraph>
      <Button type="primary">来自 @mjhcchbs/mj-ui</Button>
    </main>
  );
}
