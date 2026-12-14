<div align="center">

<!-- Animated Solar-Flare Wave Header -->
<img src="https://capsule-render.vercel.app/api?type=waving&color=0:E35252,35:EC5F4A,70:FB7B52,100:FC9E42&height=210&section=header&text=Harshit%20Mehta&fontSize=52&fontColor=ffffff&animation=fadeIn&fontAlignY=38&desc=Cloud%20Computing%20Specialist%20%E2%98%81%EF%B8%8F%20%7C%20AWS%20%C2%B7%20Kubernetes%20%C2%B7%20Terraform&descAlignY=62&descSize=18" width="100%" />

<!-- Looping Typing Animation -->
<a href="https://github.com/Harshit-Mehta-Dev/potfolio_hm">
  <img src="https://readme-typing-svg.demolab.com?font=Space+Grotesk&weight=700&size=24&duration=2600&pause=700&color=FB7B52&center=true&vCenter=true&width=720&lines=Architecting+Zero-Downtime+Cloud+Systems+%E2%9A%A1;Multi-Region+Kubernetes+%26+Terraform+Automation+%F0%9F%9A%80;Built+with+React+%2B+TypeScript+%2B+Anime.js+%E2%9C%A8" alt="Typing SVG" />
</a>

<br/>

<!-- Animated Stickers & Status Badges -->
<p>
  <img src="https://img.shields.io/badge/Cloud_Computing-E35252?style=for-the-badge&logo=amazonaws&logoColor=white" />
  <img src="https://img.shields.io/badge/Kubernetes-EC5F4A?style=for-the-badge&logo=kubernetes&logoColor=white" />
  <img src="https://img.shields.io/badge/Terraform-FB7B52?style=for-the-badge&logo=terraform&logoColor=white" />
  <img src="https://img.shields.io/badge/Docker-FC9E42?style=for-the-badge&logo=docker&logoColor=white" />
  <img src="https://img.shields.io/badge/Anime.js-E35252?style=for-the-badge&logo=javascript&logoColor=white" />
</p>

</div>

---

## ✨ About This Portfolio

> **A high-contrast, solar-flare themed Cloud Computing portfolio** blending `#E35252` → `#EC5F4A` → `#FB7B52` → `#FC9E42` with smooth `animejs` motion, a looping hand-drawn sketchy About box, and a scroll-zoom portrait reveal.

### 🔥 Key Visual & Animation Features
- 🌀 **Animated Portrait Logo (`HM.`)** — Elastic `animejs` pop-in, rotating dashed halo ring, and springy hover tilt.
- ✍️ **Looping Hand-Drawn Sketchy Box** — Continuous glowing energy stroke running around a double-line SVG border.
- 🔍 **Scroll-Zoom Portrait** — Symmetric scale-on-scroll (`0.65` → `1.04` → `0.65`) synced to viewport position.
- 🎨 **Solar-Flare Gradient Palette** — Seamless blend of `#E35252`, `#EC5F4A`, `#FB7B52`, and `#FC9E42`.

---

## 🛠️ Tech Stack

<div align="center">

| Frontend & Motion | Cloud & DevOps Focus |
| :--- | :--- |
| ⚡ **React 18 + TypeScript** | ☁️ **AWS / GCP / Azure** |
| 🎬 **Anime.js** | ☸️ **Kubernetes & Docker** |
| 🚀 **Vite 6** | 🏗️ **Terraform & CI/CD** |

</div>

---

## 🚀 Run Locally

```bash
git clone https://github.com/Harshit-Mehta-Dev/potfolio_hm.git
cd potfolio_hm
npm install
npm run dev
```

Open **http://localhost:5173/** in your browser.

---

## Cloudflare deployment

The production site is hosted on Cloudflare Workers at:

https://harshit-mehta-cloud-portfolio.portfolio-hm.workers.dev

Install the locked dependencies and build or deploy with:

```bash
npm ci
npm run build
npm run cf:preview
npm run cf:deploy
```

Cloudflare Workers Builds is connected to this repository and deploys pushes to `main`. Wrangler's `build.command` runs `npm run build` before uploading `dist/`. GitHub Actions independently runs `npm audit` and the production build on pushes and pull requests; it also deploys when `CLOUDFLARE_API_TOKEN` is configured. If that optional secret is absent, the deploy step is skipped because Cloudflare Workers Builds already handles production deployment.

To enable the optional GitHub Actions deploy as well, add `CLOUDFLARE_API_TOKEN` under the repository's **Settings → Secrets and variables → Actions**. Create a Cloudflare token with Workers Editor access scoped to this Worker/account. The Worker name and public account ID are in `wrangler.jsonc`; the API token must stay in GitHub's secret store and must never be committed or pasted into chat.

## Repository checks

GitHub Actions runs `npm audit` and the production build for pushes and pull requests to `main`, then deploys production on pushes to `main`. Dependabot checks the npm dependencies and GitHub Actions versions weekly.

---

<div align="center">

<!-- Animated Solar-Flare Wave Footer -->
<img src="https://capsule-render.vercel.app/api?type=waving&color=0:E35252,35:EC5F4A,70:FB7B52,100:FC9E42&height=120&section=footer" width="100%" />

</div>
