# Fluxia — sitio web oficial

Sitio estático (HTML, CSS y JS sin dependencias ni build). Funciona en GitHub Pages, Vercel o Netlify sin configuración extra.

```
index.html              Inicio
privacidad/index.html   Política de Privacidad  → /privacidad
terminos/index.html     Términos y Condiciones  → /terminos
eliminacion-de-datos/index.html  Instrucciones de eliminación de datos → /eliminacion-de-datos
assets/styles.css
assets/main.js
assets/favicon.svg
assets/img/             Foto de las fundadoras (WebP + JPG)
assets/vendor/          GSAP 3.13 (+ ScrollTrigger, SplitText) y Lenis 1.3, incluidas localmente
404.html                Página de error con el diseño de Fluxia
CNAME                   Dominio propio para GitHub Pages (fluxia.com.ar)
robots.txt, sitemap.xml SEO básico
```

Animaciones: GSAP (títulos palabra por palabra, apariciones al hacer scroll, conversación animada del hero, parallax) y Lenis (scroll suave). Si el visitante tiene activado «reducir movimiento» en su sistema, las animaciones se desactivan y el contenido se muestra directo.

## 1. Datos configurados

- Dominio: `fluxia.com.ar`
- Email: `contacto@fluxia.com.ar`
- WhatsApp: `+54 9 351 293-0507` (enlace `https://wa.me/5493512930507`)
- Titular (footer y páginas legales): HASCHISCH GALA · CUIT 23-43812428-4 · Lote 3 Mza 59, Barrio Cinco Lomas, La Calera, Córdoba, CP 5151, Argentina · +54 9 351 293-0507
- Los datos legales y los textos de las 3 páginas legales están en las propias páginas HTML; si cambian, actualizalos en las 5 páginas (inicio, privacidad, términos, eliminación de datos y 404).

## 2. Formulario de contacto (opcional)

Por defecto, el formulario valida los datos y abre el cliente de correo del visitante con la consulta lista para enviar a `contacto@fluxia.com.ar`.

Para recibir las consultas directamente, abrí `assets/main.js` y completá `FORM_ENDPOINT` con la URL de tu endpoint (Formspree, webhook de Make / n8n / Zapier o tu propia API). Se envía un `POST` con JSON:
`nombre, empresa, email, whatsapp, servicio, mensaje, origen, fecha`.

## 3. Publicar con HTTPS

### Subir el código a GitHub
1. En github.com: **New repository** (por ejemplo `fluxia-web`), público, **sin** README, .gitignore ni licencia.
2. En una terminal, dentro de esta carpeta (el repositorio local ya está creado y con el primer commit):
   ```bash
   git remote add origin https://github.com/fluxiatec/fluxia-web.git
   git push -u origin main
   ```
   La primera vez, Git abre el navegador para iniciar sesión en GitHub.

### GitHub Pages
1. En el repositorio: **Settings → Pages → Build and deployment**: *Deploy from a branch*, rama `main`, carpeta `/ (root)`.
2. **Custom domain** ya aparece como `fluxia.com.ar` (lo toma del archivo `CNAME`).
3. En el panel DNS de tu dominio (NIC Argentina delega en tu proveedor de DNS):
   - 4 registros `A` para `fluxia.com.ar` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - 1 registro `CNAME` para `www` → `fluxiatec.github.io`
4. Cuando el DNS propague (de minutos a 24 h), activá **Enforce HTTPS**.

> Si el email `contacto@fluxia.com.ar` usa registros `MX` del mismo dominio, no los toques: los registros de GitHub Pages no los afectan.

### Vercel
1. **Add New → Project**, importá el repositorio. Framework: *Other*, sin build command.
2. **Settings → Domains**: agregá tu dominio y configurá los registros DNS que indica Vercel. El certificado HTTPS es automático.

## 4. Para Meta (verificación de empresa / App Review)

- URL de Política de Privacidad: `https://fluxia.com.ar/privacidad/`
- URL de instrucciones de eliminación de datos: `https://fluxia.com.ar/eliminacion-de-datos/`
- URL de Términos del servicio: `https://fluxia.com.ar/terminos/`
- El email `contacto@fluxia.com.ar` debe existir y recibir correo: Meta puede usarlo para verificar el dominio.
