# Деплой OpenClaw Hub

## GitHub Pages

1. Создай публичный репозиторий `openclaw-hub`
2. Залей содержимое папки `openclaw-hub/`
3. В настройках репозитория:
   - **Pages** → Source: `Deploy from a branch`
   - Branch: `main`, folder: `/ (root)`
   - Save
4. Сайт доступен: `https://yourusername.github.io/openclaw-hub/`

## Vercel

```bash
npm i -g vercel
cd openclaw-hub
vercel --prod
```

## Netlify

1. Залей папку в Netlify Drop (drag & drop)
2. Готово — получаешь URL вида `random.netlify.app`

---

**Рекомендую GitHub Pages** — бесплатно, без ограничений.
