
import React, { useEffect, useRef } from 'react';
import { CameraConfig } from '../types';

interface Props {
  config: CameraConfig;
  onFrame?: (canvas: HTMLCanvasElement) => void;
}

const CameraPreview: React.FC<Props> = ({ config, onFrame }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let stream: MediaStream | null = null;

    const startCamera = async () => {
      try {
        const [width, height] = config.resolution.split('x').map(Number);
        stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: config.facingMode,
            width: { ideal: width },
            height: { ideal: height },
            frameRate: { ideal: config.fps }
          },
          audio: true
        });

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (err) {
        console.error("Error accessing camera:", err);
      }
    };

    startCamera();

    return () => {
      stream?.getTracks().forEach(track => track.stop());
    };
  }, [config.resolution, config.fps, config.facingMode]);

  useEffect(() => {
    const processFrame = () => {
      if (videoRef.current && canvasRef.current && onFrame) {
        const ctx = canvasRef.current.getContext('2d');
        if (ctx) {
          ctx.drawImage(videoRef.current, 0, 0, canvasRef.current.width, canvasRef.current.height);
          onFrame(canvasRef.current);
        }
      }
      requestAnimationFrame(processFrame);
    };

    const animId = requestAnimationFrame(processFrame);
    return () => cancelAnimationFrame(animId);
  }, [onFrame]);

  return (
    <div className="relative w-full h-full bg-black overflow-hidden flex items-center justify-center">
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className="w-full h-full object-cover"
        style={{ transform: config.facingMode === 'user' ? 'scaleX(-1)' : 'none' }}
      />
      <canvas
        ref={canvasRef}
        className="hidden"
        width={1280}
        height={720}
      />
      {/* Grid Overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="w-full h-1/3 border-b border-white" />
        <div className="w-full h-1/3 border-b border-white" />
        <div className="absolute inset-0 flex">
          <div className="w-1/3 h-full border-r border-white" />
          <div className="w-1/3 h-full border-r border-white" />
        </div>
      </div>
    </div>
  );
};

export default CameraPreview;
