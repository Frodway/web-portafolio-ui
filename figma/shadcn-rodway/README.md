# shadcn · Rodway: design system en Figma

Plugin local de Figma que crea en el archivo abierto:

- **Variables:** `shadcn · color` (modos Light y Dark), `shadcn · radius` y `shadcn · spacing`, con code syntax `var(--token)`.
- **Estilos de texto:** `shadcn/text-xs … text-4xl` (Geist o Inter) y `mono-xs` / `mono-sm`.
- **Componentes** enlazados a variables: Button, Badge, Status pill, Input, Switch, Checkbox, Tabs, Setting row y Card.
- **Páginas:** `shadcn · Fundamentos`, `shadcn · Componentes` y `shadcn · Ejemplo`.

## Ejecutar (Figma Desktop)

1. Descomprime esta carpeta.
2. **Plugins → Development → Import plugin from manifest…** → elige `manifest.json`.
3. **Plugins → Development → shadcn · Rodway — generador de DS**.

Volver a ejecutarlo regenera solo lo que el plugin creó (todo lo que tiene prefijo `shadcn`).

## Usar tu preset exacto

Los colores son del tema Neutral de shadcn/ui v4. Para usar tu preset, reemplaza los valores del objeto `COLORS` al inicio de `code.js` por los de `:root` y `.dark` de tu `globals.css`.

## Cambiar de tema

Selecciona un frame y ve a **Layer → Appearance → shadcn · color**, y elige Light o Dark.

## Tokens Studio

`tokens.json` trae los mismos tokens en formato DTCG.
