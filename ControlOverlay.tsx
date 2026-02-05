
import React from 'react';
import { TallyStatus, TransportStatus, CameraConfig, OMTStats } from '../types';

interface Props {
  config: CameraConfig;
  tally: TallyStatus;
  status: TransportStatus;
  stats: OMTStats;
  onConfigChange: (newConfig: Partial<CameraConfig>) => void;
  onOpenSettings: () => void;
  onToggleTransport: () => void;
  aiSuggestion?: string;
}

const ControlOverlay: React.FC<Props> = ({ 
  config, tally, status, stats, onConfigChange, onOpenSettings, onToggleTransport, aiSuggestion 
}) => {
  const getTallyColor = () => {
    switch (tally) {
      case TallyStatus.PROGRAM: return 'bg-red-600 shadow-[0_0_15px_rgba(220,38,38,0.8)]';
      case TallyStatus.PREVIEW: return 'bg-green-600 shadow-[0_0_15px_rgba(22,163,74,0.8)]';
      default: return 'bg-gray-800';
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case TransportStatus.CONNECTED: return 'text-green-400';
      case TransportStatus.CONNECTING: return 'text-yellow-400';
      case TransportStatus.ERROR: return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  return (
    <div className="absolute inset-0 flex flex-col justify-between p-4 pointer-events-none text-xs font-mono select-none">
      {/* Top Bar */}
      <div className="flex justify-between items-start pointer-events-auto">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2 bg-black/50 backdrop-blur-md p-2 rounded-lg border border-white/10">
            <div className={`w-3 h-3 rounded-full ${getTallyColor()}`} />
            <span className="font-bold tracking-widest">OMT CAM PRO</span>
          </div>
          <div className="bg-black/50 backdrop-blur-md p-2 rounded-lg border border-white/10 flex flex-col gap-1">
            <div className="flex justify-between gap-4">
              <span className="text-white/50">STATUS:</span>
              <span className={getStatusColor()}>{status}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-white/50">OUTPUT:</span>
              <span>{config.resolution} @ {stats.fps || config.fps}fps</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-white/50">BITRATE:</span>
              <span className="text-cyan-400">{stats.bitrate.toFixed(1)} Mbps</span>
            </div>
          </div>
        </div>

        <button 
          onClick={onOpenSettings}
          className="bg-black/50 backdrop-blur-md p-3 rounded-full border border-white/10 active:scale-95 transition-transform"
        >
          <i className="lucide-settings w-6 h-6"></i>
        </button>
      </div>

      {/* AI Suggestion */}
      {aiSuggestion && (
        <div className="flex justify-center w-full mb-4">
          <div className="bg-blue-600/80 backdrop-blur-md px-4 py-2 rounded-full border border-blue-400/50 flex items-center gap-2 animate-pulse">
            <i className="lucide-sparkles w-4 h-4"></i>
            <span>{aiSuggestion}</span>
          </div>
        </div>
      )}

      {/* Bottom Controls */}
      <div className="flex justify-between items-end pointer-events-auto w-full">
        {/* Left Side: Zoom / Exposure */}
        <div className="flex flex-col gap-4 w-32">
          <div className="flex flex-col gap-1">
            <div className="flex justify-between text-[10px] text-white/50">
              <span>ZOOM</span>
              <span>{config.zoom}x</span>
            </div>
            <input 
              type="range" 
              min="1" max="5" step="0.1"
              value={config.zoom}
              onChange={(e) => onConfigChange({ zoom: parseFloat(e.target.value) })}
              className="w-full h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-white"
            />
          </div>
          <div className="flex flex-col gap-1">
            <div className="flex justify-between text-[10px] text-white/50">
              <span>EXP</span>
              <span>{config.exposure > 0 ? `+${config.exposure}` : config.exposure}</span>
            </div>
            <input 
              type="range" 
              min="-2" max="2" step="0.1"
              value={config.exposure}
              onChange={(e) => onConfigChange({ exposure: parseFloat(e.target.value) })}
              className="w-full h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-white"
            />
          </div>
        </div>

        {/* Center: Connect Button */}
        <button 
          onClick={onToggleTransport}
          className={`flex flex-col items-center justify-center w-20 h-20 rounded-full border-4 transition-all active:scale-90 ${
            status === TransportStatus.CONNECTED 
            ? 'border-red-500 bg-red-500/20' 
            : 'border-white/20 bg-black/40'
          }`}
        >
          <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
            status === TransportStatus.CONNECTED ? 'bg-red-500' : 'bg-white'
          }`}>
             {status === TransportStatus.CONNECTED ? (
               <i className="lucide-square w-6 h-6 text-black fill-black"></i>
             ) : (
               <i className="lucide-play w-6 h-6 text-black fill-black translate-x-0.5"></i>
             )}
          </div>
        </button>

        {/* Right Side: Camera Flip / Flash */}
        <div className="flex flex-col gap-4 items-end">
          <button 
            onClick={() => onConfigChange({ facingMode: config.facingMode === 'user' ? 'environment' : 'user' })}
            className="w-12 h-12 flex items-center justify-center rounded-full bg-black/50 border border-white/10 active:bg-white active:text-black transition-colors"
          >
            <i className="lucide-refresh-cw w-6 h-6"></i>
          </button>
          <div className="bg-black/50 backdrop-blur-md p-2 rounded-lg border border-white/10 flex flex-col items-center gap-1">
             <span className="text-[10px] text-white/30">LATENCY</span>
             <span className="text-green-400 font-bold">{stats.latency.toFixed(0)}ms</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ControlOverlay;
