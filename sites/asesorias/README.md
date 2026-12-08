# Factura electrónica para asesorías

Sitio estático de `asesorias.stackpodium.com`. No forma parte del generador ni del despliegue de GitHub Pages de stackpodium.com.

Todas las páginas llevan `<meta name="robots" content="noindex">`. Quitarlo al publicar, el 17 de diciembre de 2026, después de la revisión legal. Hasta entonces no hace falta banner de cookies: no hay analítica, ni cookies, ni scripts o fuentes de terceros.

## Desplegar en Vercel

Proyecto aparte del sitio principal. Sin comando de build.

1. En Vercel, importar el repositorio `jchilan/stackpodium`.
2. Root Directory: `sites/asesorias`.
3. Framework Preset: Other.
4. Build Command: vacío.
5. Output Directory: el directorio del proyecto (`.` o el valor por defecto al dejar la raíz en `sites/asesorias`).
6. No hay variables de entorno.
7. `vercel.json` activa `cleanUrls`, así que `/gracias` sirve `gracias.html`. Esa es la URL de éxito ya configurada en Stripe: `https://asesorias.stackpodium.com/gracias`.

## DNS en Namecheap

En el DNS avanzado de `stackpodium.com`, un CNAME para el subdominio:

| Tipo | Host | Valor |
| --- | --- | --- |
| CNAME | `asesorias` | `cname.vercel-dns.com` |

En el proyecto de Vercel, añadir el dominio `asesorias.stackpodium.com`. Vercel muestra el destino al añadir el dominio; para un subdominio el valor habitual es `cname.vercel-dns.com`. Si Vercel indica otro destino, usar ese. No debe quedar otro registro A o CNAME en el host `asesorias`.

## GitHub Pages del sitio principal

`src/build.js` no copia esta carpeta. Si el directorio de salida del build contiene `sites/`, el generador termina con error.

El sitio de stackpodium.com se publica hoy desde la raíz de `main` con el workflow gestionado de GitHub Pages (`pages-build-deployment`). Ese workflow sube el árbol entero y no tiene una lista de exclusión. `.github/workflows/pages.yml` borra `sites/` antes de subir el artefacto, y solo despliega cuando el origen de Pages es GitHub Actions. Mientras el origen siga siendo la rama `main`, no hay que fusionar este cambio sin cambiar antes ese origen: si no, esta carpeta quedaría servida en `stackpodium.com/sites/asesorias/`.
