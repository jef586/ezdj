# Ezequiel Martinez - Landing Page & Chat Inteligente Automático

Este proyecto es una landing page para la venta de packs de música bailable, que incluye un widget de chat inteligente basado en reglas (sin IA externa).

## Características del Chat

- **100% Frontend**: No requiere servidores externos ni APIs de pago (como OpenAI).
- **Respuestas por Keywords**: Responde automáticamente a consultas sobre géneros, calidad, entrega y uso para DJs.
- **Handoff a WhatsApp**: Detecta intención de compra y deriva al usuario a WhatsApp para concretar la venta.
- **Simulación Humana**: Incluye estados de "escribiendo..." y scroll automático para una mejor experiencia.

## Configuración

1.  El número de WhatsApp se puede configurar directamente en el componente `src/components/ChatWidget.jsx`.
2.  Las respuestas y palabras clave se encuentran en la función `getResponse` dentro del mismo componente.

## Instalación

Instala las dependencias del proyecto:

```bash
npm install
```

## Ejecución

Para iniciar la landing page localmente:

```bash
npm run dev
```
La landing page estará disponible en `http://localhost:5173`.

## Estructura del Proyecto

- `src/components/ChatWidget.jsx`: Componente principal del chat con toda la lógica de respuestas.
- `src/App.jsx`: Componente principal donde se integra el widget.

## Lógica de Palabras Clave

El chat responde automáticamente si el mensaje del usuario contiene:
- **Incluye / Géneros**: Lista los estilos musicales disponibles.
- **Calidad / Audio**: Informa sobre los 320kbps MP3.
- **DJ / Mezclar**: Confirma compatibilidad con software profesional.
- **Entrega / Cómo recibo**: Explica el método de descarga digital.
- **Precio / Comprar / Pago**: Activa el botón de WhatsApp.
