
import React from 'react';
import { CameraConfig } from '../types';
import { RESOLUTIONS, FPS_OPTIONS, BITRATE_OPTIONS } from '../constants';

interface Props {
  config: CameraConfig;
  onClose: () => void;
  onConfigChange: (newConfig: Partial<CameraConfig>) => void;
}

const SettingsOverlay: React.FC<Props> = ({ config, onClose, onConfigChange }) => {
  return (
    <div className="absolute inset-0 bg-black/80 backdrop-blur-xl z-50 flex flex-col p-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-xl font-bold tracking-tight">CAMERA SETTINGS</h2>
        <button 
          onClick={onClose}
          className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 active:scale-90 transition-transform"
        >
          <i className="lucide-x w-6 h-6"></i>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto space-y-8 pb-10">
        <section>
          <label className="text-[10px] font-bold text-white/40 uppercase tracking-widest block mb-3">Resolution</label>
          <div className="grid grid-cols-2 gap-2">
            {RESOLUTIONS.map(res => (
              <button
                key={res.value}
                onClick={() => onConfigChange({ resolution: res.value })}
                className={`p-4 rounded-xl border text-sm transition-all ${
                  config.resolution === res.value 
                  ? 'border-white bg-white text-black font-bold' 
                  : 'border-white/10 bg-white/5 text-white/60 hover:bg-white/10'
                }`}
              >
                {res.label}
              </button>
            ))}
          </div>
        </section>

        <section>
          <label className="text-[10px] font-bold text-white/40 uppercase tracking-widest block mb-3">Frame Rate (FPS)</label>
          <div className="flex gap-2">
            {FPS_OPTIONS.map(fps => (
              <button
                key={fps}
                onClick={() => onConfigChange({ fps })}
                className={`flex-1 p-4 rounded-xl border text-sm transition-all ${
                  config.fps === fps 
                  ? 'border-white bg-white text-black font-bold' 
                  : 'border-white/10 bg-white/5 text-white/60 hover:bg-white/10'
                }`}
              >
                {fps} FPS
              </button>
            ))}
          </div>
        </section>

        <section>
          <label className="text-[10px] font-bold text-white/40 uppercase tracking-widest block mb-3">Transport Bitrate</label>
          <div className="space-y-2">
            {BITRATE_OPTIONS.map(opt => (
              <button
                key={opt.value}
                onClick={() => onConfigChange({ bitrate: opt.value })}
                className={`w-full p-4 rounded-xl border text-left text-sm transition-all flex justify-between items-center ${
                  config.bitrate === opt.value 
                  ? 'border-white bg-white text-black font-bold' 
                  : 'border-white/10 bg-white/5 text-white/60 hover:bg-white/10'
                }`}
              >
                <span>{opt.label}</span>
                {config.bitrate === opt.value && <i className="lucide-check w-4 h-4"></i>}
              </button>
            ))}
          </div>
        </section>

        <section className="bg-white/5 p-4 rounded-2xl border border-white/10">
          <h3 className="text-xs font-bold mb-2">OMT PROTOCOL INFO</h3>
          <p className="text-[10px] text-white/40 leading-relaxed">
            Open Media Transport (OMT) uses low-latency WebRTC data channels for metadata and prioritized UDP streams for high-fidelity video transmission.
          </p>
        </section>
      </div>

      <div className="pt-6 border-t border-white/10">
        <button 
          onClick={onClose}
          className="w-full bg-white text-black font-bold py-4 rounded-2xl active:scale-[0.98] transition-all"
        >
          SAVE CONFIGURATION
        </button>
      </div>
    </div>
  );
};

export default SettingsOverlay;
