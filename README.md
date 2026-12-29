# Portfolio de Jorge Navarro

Sitio profesional y currículum online de Jorge Navarro, desarrollador web de Mendoza, Argentina.

## Iniciar el proyecto

```bash
npm install
npm run dev
```

Abrí [http://localhost:3000](http://localhost:3000).

## Modificar textos

El contenido está centralizado en:

- `src/data/profile.ts`
- `src/data/experience.ts`
- `src/data/skills.ts`
- `src/data/projects.ts`
- `src/data/products.ts`
- `src/data/education.ts`
- `src/data/images.ts`

## Reemplazar la fotografía

La foto de Jorge está en:

- `public/images/jorge-navarro.webp`
- `public/images/profile/jorge-navarro-hero.webp`
- `public/images/profile/jorge-navarro-about.webp`

Las imágenes complementarias de entorno están en:

- `public/images/profile/workspace.webp`
- `public/images/profile/contact.webp`

Para cambiar el retrato, reemplazá esos archivos manteniendo los mismos nombres.

También podés colocar la foto definitiva en `public/images/jorge-navarro.webp` y actualizar las referencias.

## Agregar un proyecto

1. Sumá un objeto en `src/data/projects.ts`.
2. Creá la carpeta `public/projects/slug/`.
3. Generá o copiá `cover.webp` y `full.webp`.

## Ocultar un proyecto

Cambiá `published` a `false`. El registro permanece en el archivo de datos.

## Cambiar el orden

Modificá el campo `order`.

## Seleccionar destacados

Cambiá `featured` a `true` o `false`.

## Reemplazar capturas manualmente

Guardá:

- `public/projects/slug/cover.webp`
- `public/projects/slug/full.webp`

Si no querés que el script las pise, creá un archivo vacío `public/projects/slug/.manual`.

## Regenerar capturas automáticas

```bash
npm run capture:projects
npm run capture:projects -- --slug altieri
npm run capture:projects -- --missing
```

El informe queda en `reports/project-captures.json`.

## Actualizar el currículum

El CV online usa la misma fuente de datos del sitio. Editá los archivos de `src/data/` y revisá `/cv`.

## Generar el PDF

Con el sitio disponible en local:

```bash
npm run generate:cv
```

El CV descargable del sitio es `public/cv-jorge-navarro.pdf`. El script `generate:cv` arma una versión de prueba en `reports/`.

## Configurar el dominio

El dominio principal es `https://jorgenavarro.online`, sin www.

```bash
NEXT_PUBLIC_SITE_URL=https://jorgenavarro.online
```

Esa variable ya está definida en `.env.example` y `.env.production`. Las URLs canónicas, el sitemap, Open Graph y los datos estructurados usan ese dominio.

La redirección permanente de `https://www.jorgenavarro.online` hacia `https://jorgenavarro.online` está preparada en `next.config.ts`. En Vercel también conviene agregar ambos dominios y marcar la versión sin www como principal.

## Preparar GitHub

```bash
git add .
git commit -m "Portfolio profesional de Jorge Navarro"
git branch -M main
git remote add origin URL_DEL_REPOSITORIO
git push -u origin main
```

No publiques el repositorio hasta que Jorge lo solicite.

## Futuro deploy en Vercel

1. Importá el repositorio en Vercel.
2. Configurá `NEXT_PUBLIC_SITE_URL=https://jorgenavarro.online`.
3. Agregá `jorgenavarro.online` y `www.jorgenavarro.online`.
4. Dejá `jorgenavarro.online` como dominio principal.
5. Publicá solo cuando el contenido, las fotos y las capturas estén revisados.

## Scripts útiles

```bash
npm run lint
npm run typecheck
npm run build
```
