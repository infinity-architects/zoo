---
title: Infinity PPT
outline: deep
---

<script setup>
const downloadUrl = 'https://8-infinity.com/infinityPPT/infinityPPT.exe'

const zhFeatures = [
{ title: '保留裁剪信息替换图片',
desc: '针对 PowerPoint 原生“右键替换图片”后会丢失裁剪状态的问题，Infinity PPT 可以在替换图片时尽可能保留原有图片的裁剪区域、位置关系与版式效果，减少重复调整。'
},
{ title: '同图一键批量替换',
desc: '在同一个 PPT 内，如果多页或多个位置使用了同一张图片，插件可以一次性完成批量替换，不需要逐页、逐对象重复操作。'
},
{ title: '提升改稿效率',
desc: '特别适合提案、汇报、产品介绍、作品集等需要频繁替换视觉素材的场景，让“换图”从琐碎体力活变成一步完成。'
} ]

const enFeatures = [
{ title: 'Replace images while keeping crop settings',
desc: 'Infinity PPT addresses the common PowerPoint issue where replacing an image via the default right-click action loses the original crop. It helps preserve the existing crop area, placement, and layout relationship during replacement.'
},
{ title: 'Batch replace the same image in one PPT',
desc: 'If the same image appears multiple times in the same presentation, the plugin can replace all matching instances at once, instead of updating them slide by slide.'
},
{ title: 'Faster revision workflow',
desc: 'It is especially useful for proposals, reports, product decks, and portfolios where visuals change frequently, turning repetitive image updates into a one-click workflow.'
} ]
</script>

Infinity PPT
<div class="hero-switch">
<span>中文 / EN</span>
</div>

<div class="hero-grid">
<section class="hero-card">
<p class="eyebrow">PowerPoint Plugin</p>
<h2>让 PPT 换图这件事，终于不再麻烦</h2>
<p>
Infinity PPT 是一个面向 PowerPoint 的效率插件，重点解决图片替换流程中最常见、最浪费时间的两个问题：<strong>裁剪信息丢失</strong>，以及同一张图片无法快速批量替换。
</p>
<div class="action-row">
<a class="vp-button brand" :href="downloadUrl" target="_blank" rel="noopener noreferrer">下载插件</a>
<a class="vp-button alt" href="#zh-features">查看功能</a>
</div>
</section>

<section class="hero-card en">
<p class="eyebrow">Bilingual Intro</p>
<h2>Make image replacement in PPT actually efficient</h2>
<p>
Infinity PPT is a productivity plugin for PowerPoint built to solve two frustrating parts of deck editing: losing crop settings when replacing images, and manually replacing the same image across multiple slides.
</p>
<div class="action-row">
<a class="vp-button brand" :href="downloadUrl" target="_blank" rel="noopener noreferrer">Download</a>
<a class="vp-button alt" href="#en-features">Features</a>
</div>
</section>
</div>

中文介绍 {#zh-intro}
Infinity PPT 主要面向经常修改汇报、提案、作品集和演示文稿的人群。它将原本繁琐的图片替换流程做成更稳定、更高效的操作方式，减少重复劳动。

核心功能 {#zh-features}
<div class="feature-list">
<article v-for="item in zhFeatures" :key="item.title" class="feature-card">
<h4>{{ item.title }}</h4>
<p>{{ item.desc }}</p>
</article>
</div>

使用场景
客户临时更换产品图，但希望页面排版和图片裁剪效果保持不变。

同一个品牌图、人物图或产品图在多个页面重复出现，需要一次性统一替换。

临近汇报前集中改稿，希望尽可能减少机械性的重复操作。

<div class="download-panel">
<div>
<h3>下载 Infinity PPT</h3>
<p>点击下面按钮，前往插件下载页面。</p>
</div>
<a class="vp-button brand large" :href="downloadUrl" target="_blank" rel="noopener noreferrer">立即下载</a>
</div>

English {#en-intro}
Infinity PPT is designed for people who frequently revise presentations, proposals, portfolios, and internal reports. It streamlines image replacement so layout updates stay fast and predictable.

Key Features {#en-features}
<div class="feature-list">
<article v-for="item in enFeatures" :key="item.title" class="feature-card">
<h4>{{ item.title }}</h4>
<p>{{ item.desc }}</p>
</article>
</div>

Typical Use Cases
A client changes product visuals, but you want to keep the original crop and composition.

The same image appears across multiple slides and needs to be replaced in one action.

You are polishing a deck right before delivery and want to remove repetitive manual editing.

<div class="download-panel">
<div>
<h3>Get Infinity PPT</h3>
<p>Use the button below to open the plugin download page.</p>
</div>
<a class="vp-button brand large" :href="downloadUrl" target="_blank" rel="noopener noreferrer">Download Plugin</a>
</div>

<style>
.hero-switch {
margin: 0 0 1rem;
color: var(--vp-c-text-2);
font-size: 0.95rem;
letter-spacing: 0.04em;
}

.hero-grid {
display: grid;
grid-template-columns: repeat(2, minmax(0, 1fr));
gap: 1rem;
margin: 1.5rem 0 2rem;
}

.hero-card,
.feature-card,
.download-panel {
border: 1px solid var(--vp-c-divider);
background: color-mix(in srgb, var(--vp-c-bg-soft) 88%, transparent);
border-radius: 20px;
}

.hero-card {
padding: 1.5rem;
}

.hero-card.en {
background: color-mix(in srgb, var(--vp-c-bg-soft) 72%, var(--vp-c-brand-soft));
}

.eyebrow {
margin: 0 0 0.75rem;
font-size: 0.85rem;
text-transform: uppercase;
letter-spacing: 0.08em;
color: var(--vp-c-brand-1);
}

.hero-card h2 {
margin: 0 0 0.75rem;
font-size: 1.8rem;
line-height: 1.2;
}

.action-row {
display: flex;
flex-wrap: wrap;
gap: 0.75rem;
margin-top: 1.25rem;
}

.feature-list {
display: grid;
grid-template-columns: repeat(3, minmax(0, 1fr));
gap: 1rem;
margin: 1rem 0 1.5rem;
}

.feature-card {
padding: 1.25rem;
}

.feature-card h4 {
margin: 0 0 0.6rem;
font-size: 1.05rem;
}

.feature-card p {
margin: 0;
color: var(--vp-c-text-2);
line-height: 1.7;
}

.download-panel {
display: flex;
align-items: center;
justify-content: space-between;
gap: 1rem;
padding: 1.25rem 1.4rem;
margin: 1.5rem 0 2rem;
}

.vp-button.large {
white-space: nowrap;
}

@media (max-width: 960px) {
.hero-grid,
.feature-list {
grid-template-columns: 1fr;
}

.download-panel {
flex-direction: column;
align-items: flex-start;
} }
</style>