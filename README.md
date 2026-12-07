# Yang Tao · AI Native Builder

三个开源项目的互动案例。从公开材料查回出处，跟着补件调整业务判断，再看一次咨询怎样由不同角色共同推进。

- **Decision Research Agent** · 在发票试跑案例中打开周五补件，对照两份指向不同发票的记录，读回原句。
- **Multimodal Knowledge Engine** · 核对转写对应的时间戳，再试更新失败和没有检索结果时能读到什么。
- **Night Voyager** · 从家长提出预算开始，经过顾问确认、路线比较与家庭回执，最后查看受阻后的交接。

![个人网站互动案例](docs/assets/portfolio-home-desktop.png)

[现网入口](https://itao-ai.github.io/my-website/)

首页的轻量案例使用公开材料和已记录的演示状态，操作在浏览器内回放。项目详情补充真实界面、个人工作、开源实现和复现入口。三个项目分别解决不同工作问题。

## 版本与公开证据

公开内容核对日期为 **2026-12-07**。Night Voyager 和 MKE 的详情页把后续已公开源码的新增流程与稳定版本分开标注。

| 项目 | 稳定发布 | 进一步核对 |
| --- | --- | --- |
| Decision Research Agent | [v0.2.2](https://github.com/iTao-AI/decision-research-agent/releases/tag/v0.2.2) | [在线导览](https://itao-ai.github.io/decision-research-agent/) · [Vision Desk 本地操作指南](https://github.com/iTao-AI/decision-research-agent/blob/66d0e44ceb4a2e09fe0086207925ee79c05f656c/docs/operations/desk-vision-v4.md) |
| Night Voyager | [v0.1.6](https://github.com/iTao-AI/night-voyager/releases/tag/v0.1.6) | [在线案例回放](https://itao-ai.github.io/night-voyager/) · [稳定版同案例走查](https://github.com/iTao-AI/night-voyager/blob/v0.1.6/docs/operations/connected-demo.md) · [现有源码中的修订与恢复](https://github.com/iTao-AI/night-voyager/blob/d11d31808e5a5c7d16d55350d6e6e4cd98c89422/docs/operations/customer-revision-recovery.md) |
| Multimodal Knowledge Engine | [v0.1.7](https://github.com/iTao-AI/multimodal-knowledge-engine/releases/tag/v0.1.7) | [在线证据体验](https://itao-ai.github.io/multimodal-knowledge-engine/) · [稳定版证据展示](https://github.com/iTao-AI/multimodal-knowledge-engine/tree/v0.1.7/docs/evidence-workspace) · [现有源码中的离线查看器](https://github.com/iTao-AI/multimodal-knowledge-engine/blob/a7112a41727f27d6908191c63d5e1fe6f86f0510/docs/how-to/view-compiled-library.md) |

主页案例的数据在 [productPreviews.ts](src/data/productPreviews.ts)，完整项目说明在 [projects.ts](src/data/projects.ts)。详情图片使用公开提交内的原始字节，来源、散列、尺寸和适用边界见[截图清单](public/images/project-showcase-manifest.json)。DRA 使用本地案头的合成发票案例实拍，Night Voyager 使用本地合成咨询走查，MKE 使用仓库样本生成的查看器和独立证据帧。

## 本地运行与验证

```sh
npm ci
npm run dev
npm run verify:public
npm run lint
npm run build
```

站点采用 React、TypeScript、Vite 和 Tailwind CSS，GitHub Pages base 为 `/my-website/`。项目详情使用 `#/projects/<slug>`；旧 `#project/<slug>` 会自动归一化。静态验证检查公开文案、入口、图片来源与散列，以及敏感信息模式。
