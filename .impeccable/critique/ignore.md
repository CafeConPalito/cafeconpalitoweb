# Hallazgos descartados en las críticas

- **Fechas «desde 2021» vs «promoción 2022-2024» vs CFGS 09/2022:** no es una contradicción. El curso 2021-2022 empieza en septiembre y las fechas son coherentes. No marcarlo como incoherencia de datos.
- **Texto `ink-muted` (#aeb4c2) sobre navy marcado como gray-on-color:** su contraste va de 5,3:1 a 7,3:1 y cumple WCAG AA. No es un problema de accesibilidad.
- **bounce-easing en `--ease-ccp-spring`:** solo lo usa el giro del logo del navbar al pasar el ratón. Es un rebote pequeño y deliberado; se queda.
- **design-system-color `#ffffff` en `src/index.css` (`@media print`)**: es el papel de la hoja de impresión de los CV, no un color de pantalla. Aceptado.
