import { useRef } from "react";
import Webcam from "react-webcam";  
import { useFaceRecognition } from "./hooks/useFaceRecognition";
import { Results } from "./components/Results";
import { Camera } from "./components/Camera";

function App() {
  const webcamRef = useRef<Webcam>(null);
  const { userData, error, isLoading, capturarYProcesar } = useFaceRecognition(webcamRef);

  return (
    <div className={"App"}>
      <header className={"AppHeader"}>
        <h2>Sistema de Reconocimiento (Demo OpenCV + TS)</h2>
        <div className={"container"}>
          <Camera onCapture={capturarYProcesar} webcamRef={webcamRef} isLoading={isLoading} />
          <Results data={userData} error={error} isLoading={isLoading} />
        </div>
      </header>
    </div>
  );
}

export default App;
