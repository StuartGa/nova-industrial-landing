# Nova Industrial — Landing (ejemplo)

Cliente de **demostración** generado desde [landing-template](https://github.com/StuartGa/landing-template).

Muestra cómo queda un proyecto real tras ejecutar `npm run setup` y personalizar contenido.

**Demo:** https://stuartga.github.io/nova-industrial-landing/

## Cómo se creó

```bash
git clone https://github.com/StuartGa/landing-template.git nova-industrial-landing
cd nova-industrial-landing
npm install
npm run setup -- \
  --name "Nova Industrial" \
  --slug "nova-industrial-landing" \
  --url "https://stuartga.github.io/nova-industrial-landing" \
  --email "contacto@novaindustrial.com"
# Editar src/data/siteContent.ts + imágenes
```

## Desarrollo

```bash
npm run dev
npm run test
npm run build
```

Ver [CUSTOMIZATION.md](docs/CUSTOMIZATION.md) en la plantilla original.
