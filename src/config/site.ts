export interface SeriesMeta {
  slug: string;
  name: string;
  description: string;
  badge: string;
  order: number;
}

export const SITE = {
  title: '荒原饮露的笔记',
  shortTitle: '荒原饮露',
  description: '所有你现在觉得理所当然的平稳运行，背后都有曾经为之崩溃过的人。',
  url: 'https://missf.top',
  lang: 'zh-CN',
  author: {
    name: '荒原饮露',
    role: '运维 / 云原生笔记作者',
    bio: '所有你现在觉得理所当然的平稳运行，背后都有曾经为之崩溃过的人。',
    github: 'https://github.com/MF-ReStart',
    repo: 'https://github.com/MF-ReStart/mf-restart.github.io',
  },
  nav: [
    { label: '主页', href: '/' },
    { label: '专题', href: '/series/' },
    { label: '归档', href: '/archive/' },
    { label: '关于', href: '/about/' },
  ],
} as const;

export const SERIES_META: Record<string, SeriesMeta> = {
  kubernetes: {
    slug: 'kubernetes',
    name: 'Kubernetes',
    description: '从集群架构、部署、工作负载、Service/Ingress、存储配置到安全准入控制的系统笔记。',
    badge: 'K8s',
    order: 1,
  },
  docker: {
    slug: 'docker',
    name: 'Docker',
    description: '容器核心概念、安装、镜像与容器管理、数据持久化、网络模型与 Dockerfile 实践。',
    badge: 'Docker',
    order: 2,
  },
  mysql: {
    slug: 'mysql',
    name: 'MySQL',
    description: '关系型数据库基础与日常运维沉淀，持续更新中。',
    badge: 'SQL',
    order: 3,
  },
};
