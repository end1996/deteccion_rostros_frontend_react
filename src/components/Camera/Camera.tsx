import Webcam from "react-webcam";

interface CameraProps {
  onCapture: () => void;
  webcamRef: React.RefObject<Webcam | null>;
  isLoading: boolean;
}

export const Camera = ({ onCapture, webcamRef, isLoading }: CameraProps) => {
  return (
    <div className={"webcamContainer"}>
      <h3>Cámara</h3>
      <Webcam
        audio={false}
        screenshotFormat="image/jpeg"
        width="100%"
        ref={webcamRef}
        videoConstraints={{ width: 640, height: 480, facingMode: "user" }}
        className={"webcam"}
      />

      <button
        className={"scanButton"}
        onClick={onCapture}
        disabled={isLoading}
      >
        {isLoading ? "Procesando con OpenCV..." : "Identificar Rostro"}
      </button>
    </div>
  );
};
