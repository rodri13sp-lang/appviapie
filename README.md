# Vigilancia de vía a pie · PWA

Aplicación web progresiva (PWA) instalable en Android e iOS para consulta en campo del catálogo de defectos según **ADIF-IT-301-001-VIA-27 Rev. 2 · Abril 2024** (Anexos A-01 y A-02).

## Contenido del paquete

```
vigilancia-via-a-pie/
├── index.html              ← entrada principal
├── app.js                  ← lógica
├── data.js                 ← catálogo A-01 + tolerancias A-02
├── manifest.webmanifest    ← metadatos PWA
├── service-worker.js       ← cache offline
├── icon-192.png            ← icono Android
├── icon-512.png            ← icono Android grande / splash
└── README.md               ← este archivo
```

## Cómo desplegarla (gratis, 2 minutos)

La PWA necesita HTTPS para que el inspector pueda **instalarla** desde Chrome del móvil. Opciones recomendadas:

### Opción A — GitHub Pages (recomendada)
1. Crear un repositorio en GitHub (público o privado, da igual).
2. Subir todos los archivos a la raíz del repositorio.
3. Ajustes → Pages → Source: `main` / root → Save.
4. En 1-2 minutos tendrás una URL como `https://tuusuario.github.io/nombre-repo/`.
5. Abrir esa URL en Chrome del móvil del inspector.

### Opción B — Netlify Drop (sin cuenta necesaria)
1. Abrir <https://app.netlify.com/drop>.
2. Arrastrar la carpeta `vigilancia-via-a-pie` entera al navegador.
3. Netlify te da una URL pública HTTPS al instante.

### Opción C — Servidor interno ADIF
Subir los archivos a cualquier servidor web propio que sirva por HTTPS.

## Cómo instalarla en el móvil del inspector

### Android (Chrome)
1. Abrir la URL en Chrome.
2. Aparecerá un banner "Instalar en el móvil" automáticamente, o usar menú ⋮ → **Instalar aplicación** / **Añadir a pantalla principal**.
3. La app aparece con icono propio en el cajón de aplicaciones.
4. Al abrirla, va a pantalla completa, sin barra de Chrome.

### iOS (Safari)
1. Abrir la URL en Safari.
2. Botón Compartir → **Añadir a pantalla de inicio**.

## Funciona sin conexión

En cuanto la app se carga una vez con conexión, el service worker guarda todos los archivos en caché. A partir de ese momento funciona **sin internet** (útil en túneles, zonas sin cobertura, túneles ferroviarios).

## Funcionalidades

- **17 elementos** del Anexo A-01 con todos sus defectos catalogados
- **Tolerancias detalladas** del Anexo A-02 (carril, sujeciones, traviesas, geometría)
- **Filtros** por nivel IAL / IL / AL con contadores
- **Buscador global** sobre elementos y observaciones
- **Recientes**: últimos 10 elementos consultados (almacenados localmente)
- **Copiar para ficha**: bloque listo para pegar en la Hoja A-03
- **Toque largo** sobre un defecto para copiarlo directamente
- **Swipe horizontal** sobre la lista para cambiar de filtro
- **Modo claro/oscuro** con conmutador (modo claro de alto contraste para uso bajo sol directo)
- **Bottom nav** con 4 secciones: Elementos · Buscar · Recientes · Info
- **Haptic feedback** en interacciones (vibración corta)

## Uso interno

Esta herramienta es una **ayuda de consulta en campo** para el inspector. No sustituye:
- La Hoja de Control oficial `ADIF-IT-301-001-VIA-27-F-03`.
- La carga de datos en la aplicación de Mantenimiento Preventivo de ADIF/ADIF-AV.

## Privacidad

- **No hay backend**, no hay servidor de datos, no se envía nada a internet.
- Los "recientes" se guardan únicamente en el navegador del dispositivo (`localStorage`).
- El service worker solo cachea los archivos de la propia app.

## Compatibilidad

- Chrome / Edge / Samsung Internet en Android 8+
- Safari en iOS 13+
- Cualquier navegador moderno de escritorio
