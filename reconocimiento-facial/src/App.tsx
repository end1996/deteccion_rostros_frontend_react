// src/App.tsx
import { useState, useRef } from 'react';
import Webcam from 'react-webcam';
import axios from 'axios';
import styles from './App.module.css'; // Importando estilos como módulos

// --- Definición de Tipos (Buena práctica) ---

interface Usuario {
  id: number;
  nombre_completo: string;
}

// Usamos un tipo de unión para los estados, esto es tipado estricto
type EstadoTramite = 'Aprobado' | 'Pendiente' | 'En Revisión' | 'Rechazado';

interface Tramite {
  id: number;
  usuario_id: number;
  nombre_tramite: string;
  estado: EstadoTramite; // Usamos el tipo estricto
}

// Esta es la forma de la respuesta de nuestra API de Flask
interface UserDataResponse {
  usuario: Usuario;
  tramites: Tramite[];
  imagen_detectada: string;
}

// --- Función Helper (sin cambios) ---
function dataURLtoBlob(dataurl: string): Blob {
  // El código de esta función es el mismo de la respuesta anterior
  // ... (Divide, atob, etc.)
  const arr = dataurl.split(',');
  const mimeMatch = arr[0].match(/:(.*?);/);
  if (!mimeMatch) throw new Error("Formato de data URL inválido");

  const mime = mimeMatch[1];
  const bstr = atob(arr[1]);
  let n = bstr.length;
  const u8arr = new Uint8Array(n);
  while (n--) {
    u8arr[n] = bstr.charCodeAt(n);
  }
  return new Blob([u8arr], { type: mime });
}

// --- Componente Principal ---

function App() {
  const webcamRef = useRef<Webcam>(null);

  // Tipado estricto para los estados
  const [userData, setUserData] = useState<UserDataResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  /**
   * Captura la imagen y la envía al backend de Flask.
   */
  const capturarYProcesar = async (): Promise<void> => {
    setIsLoading(true);
    setUserData(null);
    setError(null);

    // 1. Validar que la referencia de la cámara existe (buena práctica)
    if (!webcamRef.current) {
      setError("La cámara no está lista. Por favor, recargue.");
      setIsLoading(false);
      return;
    }

    // 2. Tomar la foto
    const imageSrc = webcamRef.current.getScreenshot();
    if (!imageSrc) {
      setError("No se pudo tomar la foto. Intente de nuevo.");
      setIsLoading(false);
      return;
    }

    try {
      // 3. Convertir de Base64 a Blob
      const imagenBlob = dataURLtoBlob(imageSrc);
      const formData = new FormData();
      formData.append("imagen", imagenBlob, "captura.jpg");

      // 4. Enviar al backend (tipamos la respuesta esperada con <UserDataResponse>)
      const response = await axios.post<UserDataResponse>(
        "http://127.0.0.1:5000/api/identificar",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      // 5. Éxito: Guardar los datos en el estado
      setUserData(response.data);

    } catch (err) {
      // 6. Manejo de errores (buena práctica con Axios)
      let errorMsg = "Ocurrió un error desconocido.";
      if (axios.isAxiosError(err)) {
        // El error vino del backend (ej. 404 "Usuario no encontrado")
        if (err.response) {
          errorMsg = err.response.data?.error || "Error del servidor";
        } else if (err.request) {
          // El backend no respondió
          errorMsg = "No se pudo conectar con el servidor. ¿Está encendido?";
        } else {
          errorMsg = err.message;
        }
      } else if (err instanceof Error) {
        errorMsg = err.message;
      }
      setError(errorMsg);
      console.error(err);
    } finally {
      // Asegurarnos de detener la carga pase lo que pase
      setIsLoading(false);
    }
  };

  /**
   * Helper para aplicar clases de CSS dinámicas según el estado del trámite.
   * Esto es más limpio que lógica compleja en el JSX.
   */
  const getEstadoClassName = (estado: EstadoTramite): string => {
    switch (estado) {
      case 'Aprobado':
        return styles.aprobado;
      case 'Pendiente':
        return styles.pendiente;
      case 'En Revisión':
        return styles.en_revision; // CSS no maneja bien los espacios
      case 'Rechazado':
        return styles.rechazado;
      default:
        return '';
    }
  };

  return (
    // Usamos `styles.App` en lugar de "App"
    <div className={styles.App}>
      <header className={styles.AppHeader}>
        <h2>Sistema de Reconocimiento (Demo OpenCV + TS)</h2>

        <div className={styles.container}>
          <div className={styles.webcamContainer}>
            <h3>Cámara</h3>
            <Webcam
              audio={false}
              screenshotFormat="image/jpeg"
              width="100%"
              ref={webcamRef}
              videoConstraints={{
                width: 640,
                height: 480,
                facingMode: 'user'
              }}
              className={styles.webcam}
            />

            <button
              className={styles.scanButton}
              onClick={capturarYProcesar}
              disabled={isLoading}
            >
              {isLoading ? "Procesando con OpenCV..." : "Identificar Rostro"}
            </button>
          </div>

          <div className={styles.resultsContainer}>
            <h3>Resultados</h3>
            {isLoading && <p>Identificando...</p>}

            {error && <p className={styles.errorMsg}>{error}</p>}

            {/* Renderizado condicional si hay datos */}
            {userData && (
              <div className={styles.userData}>
                <h3>Usuario Identificado:</h3>
                <p>
                  <strong>Nombre:</strong> {userData.usuario.nombre_completo}
                </p>

                {/* 👇 NUEVO BLOQUE: Mostrar la imagen con el recuadro */}
                {userData.imagen_detectada && (
                  <div className={styles.imagenProcesada}>
                    <h4>Imagen Procesada (Detección Facial):</h4>
                    <img
                      src={`data:image/jpeg;base64,${userData.imagen_detectada}`}
                      alt="Rostro detectado"
                      className={styles.imgResultado}
                    />
                  </div>
                )}

                <hr />

                <h4>Trámites Registrados:</h4>
                {userData.tramites.length > 0 ? (
                  <ul>
                    {userData.tramites.map((tramite) => (
                      <li key={tramite.id}>
                        <strong>{tramite.nombre_tramite}:</strong>
                        {/* Uso de clases dinámicas con CSS Modules:
                          Aplica la clase base 'estado' y la clase dinámica
                        */}
                        <span
                          className={`${styles.estado} ${getEstadoClassName(tramite.estado)}`}
                        >
                          {tramite.estado}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p>No hay trámites para este usuario.</p>
                )}
              </div>
            )}
          </div>
        </div>
      </header>
    </div>
  );
};

export default App;