# seakee.dev

Static personal homepage and domain hub for [seakee.dev](https://seakee.dev/).

## Stack & Principles

- Plain static HTML, CSS, and small progressive-enhancement JavaScript (`site/`)
- Zero external fonts, CDNs, or analytics SDKs
- Light and dark themes following `prefers-color-scheme` with manual toggle persisted in `localStorage`
- Native vector product previews (no downscaled screenshots) and `prefers-reduced-motion` support

## Local Preview

```bash
python3 -m http.server 8080 -d site
```

Open <http://localhost:8080/>.

## Deployment (GitHub Pages)

Pushes to `main` deploy `site/` via `.github/workflows/deploy.yml` with custom domain `seakee.dev` (`site/CNAME`).

### DNS Setup for Apex Domain `seakee.dev`

Configure one of the following at your DNS provider:

- **GitHub Pages A / AAAA records** (recommended for standard DNS):
  - `A`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
  - `AAAA`: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`
- **Cloudflare DNS** (CNAME flattening at apex):
  - `CNAME` `@` → `seakee.github.io` (DNS only until GitHub Pages TLS certificate is issued)
