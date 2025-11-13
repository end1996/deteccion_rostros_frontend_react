import type { EstadoTramite } from "../../types/tramite";
import type { UserDataResponse } from "../../types/useDataResponse";
  
interface ResultsProps {
  data: UserDataResponse | null;
  error: string | null;
  isLoading: boolean;
}

const getEstadoClassName = (estado: EstadoTramite): string => {
  switch (estado) {
    case "Aprobado":
      return "aprobado";
    case "Pendiente":
      return "pendiente";
    case "En Revisión":
      return "en_revision";
    case "Rechazado":
      return "rechazado";
    default:
      return "";
  }
};

export const Results = ({ data, error, isLoading }: ResultsProps) => {
  return (
    <div className={"resultsContainer"}>
      <h3>Resultados</h3>
      {isLoading && <p>Identificando...</p>}
      {error && <p className={"errorMsg"}>{error}</p>}

      {data && (
        <div className={"userData"}>
          <h3>Usuario Identificado:</h3>
          <p>
            <strong>Nombre:</strong> {data.usuario.nombre_completo}
          </p>

          {data.imagen_detectada && (
            <div className={"imagenProcesada"}>
              <h4>Imagen Procesada (Detección Facial):</h4>
              <img
                src={`data:image/jpeg;base64,${data.imagen_detectada}`}
                alt="Rostro detectado"
                className={"imgResultado"}
              />
            </div>
          )}

          <hr />

          <h4>Trámites Registrados:</h4>
          {data.tramites.length > 0 ? (
            <ul>
              {data.tramites.map((t) => (
                <li key={t.id}>
                  <div className="resultsItem">
                  <strong>{t.nombre_tramite}:</strong>
                  
                    <span
                      className={`${"estado"} ${getEstadoClassName(t.estado)}`}
                    >
                      {t.estado}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p>No hay trámites para este usuario.</p>
          )}
        </div>
      )}
    </div>
  );
};
