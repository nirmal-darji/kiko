# Kiko — Pediatric OPD Clinic Desk & Branded Parent App Website

Free static marketing & interactive preview website hosted on **GitHub Pages**:
- Live URL: `https://nirmal-darji.github.io/kiko/`
- Includes `privacy.html` and `terms.html` ready for Google Play Store & custom domain launch.

## Quick Customization

### 1. Connect Your WhatsApp Number (5 seconds)
Open `assets/config.js` and set `whatsappNumber` with country code (digits only, no `+` or spaces):

```js
window.KIKO_CONFIG = {
  whatsappNumber: "9198XXXXXXXX",
  contactEmail: "hello@yourdomain.in",
  regionLabel: "Ahmedabad & Pan-India Pediatric Clinics",
};
```

Commit & push to `main` — GitHub Pages updates automatically in ~30 seconds.

### 2. Move to Your Own Custom Domain Later (Free on GitHub Pages)
When you purchase a domain (e.g. `getkiko.in` or `kikohealth.in`):
1. Add a `CNAME` file in the root of this repo containing just your domain (e.g. `getkiko.in`).
2. At your domain registrar (Cloudflare / GoDaddy / Namecheap), point your apex domain `A` records to GitHub Pages IPs (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`) and `www` `CNAME` to `nirmal-darji.github.io`.
3. In **Repo Settings → Pages**, enable **Enforce HTTPS** (free SSL certificate included automatically).
