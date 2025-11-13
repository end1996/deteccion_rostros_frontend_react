import { useState } from "react";
import axios from "axios";
import { dataURLtoBlob } from "../utils/dataURLtoBlob";
import type { UserDataResponse } from "../types/useDataResponse";

export const useFaceRecognition = (webcamRef: React.RefObject<any>) => {
  const [userData, setUserData] = useState<UserDataResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const capturarYProcesar = async (): Promise<void> => {
    setIsLoading(true);
    setUserData(null);
    setError(null);

    if (!webcamRef.current) {
      setError("La cámara no está lista. Por favor, recargue.");
      setIsLoading(false);
      return;
    }

    const imageSrc = webcamRef.current.getScreenshot();
    if (!imageSrc) {
      setError("No se pudo tomar la foto. Intente de nuevo.");
      setIsLoading(false);
      return;
    }

    try {
      const imagenBlob = dataURLtoBlob(imageSrc);
      const formData = new FormData();
      formData.append("imagen", imagenBlob, "captura.jpg");

      const response = await axios.post<UserDataResponse>(
        "http://127.0.0.1:5000/api/identificar",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      setUserData(response.data);
    } catch (err) {
      let errorMsg = "Ocurrió un error desconocido.";
      if (axios.isAxiosError(err)) {
        if (err.response) errorMsg = err.response.data?.error || "Error del servidor";
        else if (err.request) errorMsg = "No se pudo conectar con el servidor.";
        else errorMsg = err.message;
      } else if (err instanceof Error) errorMsg = err.message;

      setError(errorMsg);
    } finally {
      setIsLoading(false);
    }
  };

  return { userData, error, isLoading, capturarYProcesar };
};
