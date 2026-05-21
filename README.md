# VA Peptides

Standalone Next.js storefront for VA Health & Wellness peptide therapy.

## Local dev

```bash
npm install
npm run dev -w peptides   # http://localhost:4322
```

## Deploy (GitHub + Vercel)

1. Authenticate once:
   ```bash
   gh auth login
   vercel login
   ```

2. Run the setup script from the repo root:
   ```bash
   ./scripts/setup-remote.sh
   ```

3. In Vercel → **Project Settings → General**, confirm:
   - **Root Directory:** `peptides`
   - **Install Command:** `cd .. && npm install`
   - **Build Command:** `cd .. && npm run build --workspace=peptides`

4. Add your custom domain under **Project Settings → Domains**.

## Structure

```
va-peptides/
├── peptides/              Next.js app
└── packages/design-system/  Shared brand CSS tokens
```
