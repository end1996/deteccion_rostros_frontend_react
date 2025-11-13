# Sistema de Reconocimiento Facial

Aplicación web de reconocimiento facial que permite identificar usuarios a través de la cámara web.

## 🚀 Características

- Captura de imágenes en tiempo real
- Procesamiento de imágenes para reconocimiento facial
- Interfaz de usuario intuitiva
- Desarrollado con React, TypeScript y Vite
- Integración con API de reconocimiento facial

## 🛠️ Tecnologías

### Frontend
- React 18 con TypeScript
- Vite como bundler
- Axios para peticiones HTTP
- Webcam API para acceso a la cámara
- CSS Modules para estilos

### Backend (requerido)
- Python con Flask/FastAPI
- OpenCV para procesamiento de imágenes
- Algoritmos de reconocimiento facial (FaceNet/dlib)
- Base de datos para almacenar rostros conocidos

## 📁 Estructura del Proyecto

```
reconocimiento-facial/
├── src/
│   ├── components/     # Componentes de React
│   │   ├── Camera/     # Componente de cámara
│   │   └── Results/    # Componente de resultados
│   ├── hooks/          # Custom Hooks
│   ├── types/          # Definiciones de tipos TypeScript
│   ├── utils/          # Utilidades
│   ├── App.tsx         # Componente raíz
│   └── main.tsx        # Punto de entrada
├── public/             # Archivos estáticos
└── docs/               # Documentación
```

## 🔌 API

### Endpoints

- **POST /api/identificar**
  - **Descripción**: Procesa una imagen para reconocimiento facial
  - **Método**: POST
  - **Content-Type**: multipart/form-data
  - **Parámetros**:
    - `imagen`: Archivo de imagen (JPG/JPEG/PNG)
  - **Respuesta Exitosa**:
    ```json
    {
      "success": true,
      "user": {
        "id": "string",
        "nombre": "string",
        "apellido": "string",
        "dni": "string"
      }
    }
    ```
  - **Respuesta de Error**:
    ```json
    {
      "error": "Mensaje de error descriptivo"
    }
    ```

## 🚀 Instalación

1. Clona el repositorio:
   ```bash
   git clone [URL_DEL_REPOSITORIO]
   cd reconocimiento-facial
   ```

2. Instala las dependencias:
   ```bash
   npm install
   ```

3. Configura el backend:
   - Asegúrate de tener el servidor de reconocimiento facial en ejecución en `http://127.0.0.1:5000`
   - Configura las variables de entorno si es necesario

4. Inicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```

5. Abre tu navegador en `http://localhost:5173`

## 🧪 Pruebas

Para ejecutar las pruebas:

```bash
npm test
```

## 🛠️ Despliegue

Para crear una versión de producción:

```bash
npm run build
```

## 🏗️ Arquitectura y Componentes

### Estructura de Componentes

1. **Componente Principal (`App.tsx`)**
   - **Función**: Componente raíz que orquesta la aplicación.
   - **Responsabilidades**:
     - Gestiona el estado global de la aplicación.
     - Integra los componentes principales: `Camera` y `Results`.
     - Maneja la lógica de reconocimiento facial a través del hook personalizado `useFaceRecognition`.

2. **Componente `Camera` (`src/components/Camera/`)**
   - **Función**: Captura de imágenes desde la cámara web.
   - **Responsabilidades**:
     - Inicializar y controlar la cámara del dispositivo.
     - Capturar imágenes cuando se solicita.
     - Proporcionar una interfaz para que el usuario tome fotos.

3. **Componente `Results` (`src/components/Results/`)**
   - **Función**: Muestra los resultados del reconocimiento facial.
   - **Responsabilidades**:
     - Mostrar los datos del usuario identificado.
     - Manejar estados de carga y errores.
     - Proporcionar retroalimentación visual al usuario.

### Hooks Personalizados

1. **`useFaceRecognition` (`src/hooks/useFaceRecognition.ts`)**
   - **Función**: Gestiona la lógica de reconocimiento facial.
   - **Responsabilidades**:
     - Capturar imágenes desde la cámara.
     - Enviar imágenes al backend para su procesamiento.
     - Manejar las respuestas del servidor (éxito/error).
     - Actualizar el estado de la aplicación con los resultados.

### Utilidades

1. **`dataURLtoBlob` (`src/utils/dataURLtoBlob.ts`)**
   - **Función**: Convierte una imagen en formato DataURL a un objeto Blob.
   - **Uso**: Necesario para enviar la imagen capturada al servidor en el formato correcto.

### Tipos

1. **Definiciones de Tipos (`src/types/`)**
   - **Contenido**:
     - `usuario.ts`: Define la estructura de los datos del usuario.
     - `useDataResponse.ts`: Define la estructura de la respuesta del servidor.
     - `tramite.ts`: (Si aplica) Define la estructura de los trámites relacionados.

### Flujo de la Aplicación

1. **Inicio**: El usuario abre la aplicación y se le solicita permiso para acceder a la cámara.
2. **Captura**: El usuario toma una foto a través del componente `Camera`.
3. **Procesamiento**: La imagen se envía al backend a través de `useFaceRecognition`.
4. **Resultados**: El componente `Results` muestra la información del usuario identificado o un mensaje de error.

## 📝 Notas de Desarrollo

- El frontend está diseñado para ser liviano y delegar el procesamiento pesado al backend
- La comunicación es síncrona
- Se recomienda implementar autenticación JWT para entornos de producción
- La aplicación requiere acceso a la cámara del dispositivo
- Las imágenes se envían al servidor en `http://127.0.0.1:5000/api/identificar`

## 🤝 Contribución

1. Haz un Fork del proyecto
2. Crea una rama para tu característica (`git checkout -b feature/AmazingFeature`)
3. Haz commit de tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Haz push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Distribuido bajo la licencia MIT. Ver `LICENSE` para más información.

## ✉️ Contacto

[Enmanuel Nava] - [end199615@gmail.com]

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
