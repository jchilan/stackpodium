# StackPodium

Sitio estático de https://stackpodium.com, en español (es-ES). Dos servicios: Cobra a tiempo y el panel de migración a factura electrónica para asesorías.

El HTML público lo genera `src/build.js`. No lo edites a mano.

## Generar el sitio

```
node src/build.js /tmp/site stackpodium.com
```

El directorio de salida tiene que ser `/tmp/<nombre>` o `_site` en la raíz del repositorio. El generador no copia `sites/` ni `src/`. Si la salida contiene `sites/`, el build termina con error.

Para dejar esa salida en la raíz del repositorio (lo que GitHub Pages publica si el origen sigue siendo la rama):

```
node src/build.js /tmp/site stackpodium.com && node src/sync-public.js /tmp/site
```

`src/sync-public.js` no borra ni modifica `sites/`, `src/` ni `.github/`.

## Qué se publica

El workflow `.github/workflows/pages.yml` ejecuta `node src/build.js _site stackpodium.com` y despliega solo `_site`.

`sites/asesorias/` permanece en el repositorio y no entra en el artefacto ni en `sitemap.xml`. `asesorias.stackpodium.com` se publica desde su propio repositorio.

## Origen de GitHub Pages

Hoy el repositorio puede seguir en «Deploy from a branch» (rama `main`, carpeta `/`). Ese modo sube el árbol entero, incluida `sites/asesorias/`, y este workflow no llega a desplegar.

El propietario tiene que cambiar el origen:

1. En el repositorio, Settings → Pages → Build and deployment.
2. Source: **GitHub Actions**.

Hazlo en cuanto `pages.yml` esté en `main`. Hasta entonces, una publicación desde la rama puede servir `stackpodium.com/sites/asesorias/`. `robots.txt` pide no rastrear `/sites/`, pero el cambio de origen es lo que deja la carpeta fuera del sitio.

## Direcciones antiguas

GitHub Pages no envía un HTTP 301. Cada URL del sitemap anterior es un HTML mínimo con:

- `<meta http-equiv="refresh" content="0; url=https://stackpodium.com/">`
- `<link rel="canonical" href="https://stackpodium.com/">`
- un enlace visible
- `location.replace` para el navegador

La respuesta de esas páginas es 200. Es la opción estática que Pages permite. `404.html` usa el mismo marcado para el resto de rutas que ya no existen; esa respuesta sigue siendo un 404.

## Datos legales abiertos

El NIF publicado es 49806559J y el domicilio es Granollers. Datos registrales, fuero, plazos de conservación y el reembolso del primer mes del panel siguen abiertos. Hay que completarlos y revisar aviso legal, condiciones, privacidad y cookies antes de dar el texto por cerrado.
