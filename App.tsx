
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { CameraConfig, TallyStatus, TransportStatus, OMTStats } from './types';
import CameraPreview from './components/CameraPreview';
import ControlOverlay from './components/ControlOverlay';
import SettingsOverlay from './components/SettingsOverlay';
import { OMTService } from './services/omtService';
import { GeminiService } from './services/geminiService';

const App: React.FC = () => {
  const [config, setConfig] = useState<CameraConfig>({
    resolution: '1920x1080',
    fps: 30,
    facingMode: 'environment',
    bitrate: 10000000,
    exposure: 0,
    zoom: 1
  });

  const [tally, setTally] = useState<TallyStatus>(TallyStatus.OFF);
  const [transportStatus, setTransportStatus] = useState<TransportStatus>(TransportStatus.DISCONNECTED);
  const [stats, setStats] = useState<OMTStats>({ bitrate: 0, latency: 0, packetsLost: 0, fps: 0 });
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [aiSuggestion, setAiSuggestion] = useState<string | undefined>();
  
  const omtServiceRef = useRef<OMTService | null>(null);
  const geminiServiceRef = useRef<GeminiService | null>(null);
  const lastAiAnalysisRef = useRef<number>(0);

  useEffect(() => {
    omtServiceRef.current = new OMTService(
      (status) => setTransportStatus(status),
      (newStats) => setStats(newStats)
    );
    geminiServiceRef.current = new GeminiService();

    // Simulate random tally changes (usually comes from an external mixer)
    const interval = setInterval(() => {
      const rand = Math.random();
      if (rand > 0.95) setTally(TallyStatus.PROGRAM);
      else if (rand > 0.9) setTally(TallyStatus.PREVIEW);
      else if (rand > 0.8) setTally(TallyStatus.OFF);
    }, 5000);

    return () => {
      omtServiceRef.current?.disconnect();
      clearInterval(interval);
    };
  }, []);

  const handleConfigChange = useCallback((newConfig: Partial<CameraConfig>) => {
    setConfig(prev => ({ ...prev, ...newConfig }));
  }, []);

  const handleToggleTransport = useCallback(() => {
    if (transportStatus === TransportStatus.CONNECTED) {
      omtServiceRef.current?.disconnect();
    } else {
      omtServiceRef.current?.connect('omt://studio-1.local:5000');
    }
  }, [transportStatus]);

  const handleFrame = useCallback(async (canvas: HTMLCanvasElement) => {
    // Only analyze every 5 seconds to avoid API spam
    const now = Date.now();
    if (now - lastAiAnalysisRef.current > 5000 && geminiServiceRef.current) {
      lastAiAnalysisRef.current = now;
      const dataUrl = canvas.toDataURL('image/jpeg', 0.5);
      const result = await geminiServiceRef.current.analyzeScene(dataUrl);
      setAiSuggestion(result.suggestion);
    }
  }, []);

  return (
    <div className="fixed inset-0 bg-black overflow-hidden flex items-center justify-center">
      {/* Background Camera Layer */}
      <CameraPreview config={config} onFrame={handleFrame} />

      {/* UI Overlay Layer */}
      <ControlOverlay 
        config={config}
        tally={tally}
        status={transportStatus}
        stats={stats}
        onConfigChange={handleConfigChange}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onToggleTransport={handleToggleTransport}
        aiSuggestion={aiSuggestion}
      />

      {/* Settings Modal */}
      {isSettingsOpen && (
        <SettingsOverlay 
          config={config}
          onClose={() => setIsSettingsOpen(false)}
          onConfigChange={handleConfigChange}
        />
      )}

      {/* Initial Permission Guide Overlay (if not connected) */}
      {transportStatus === TransportStatus.DISCONNECTED && !isSettingsOpen && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none text-center">
           <p className="text-white/20 text-[10px] tracking-widest uppercase">Tap play to start OMT stream</p>
        </div>
      )}
    </div>
  );
};

export default App;
