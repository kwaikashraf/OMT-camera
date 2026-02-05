
export enum TallyStatus {
  OFF = 'OFF',
  PREVIEW = 'PREVIEW',
  PROGRAM = 'PROGRAM'
}

export enum TransportStatus {
  DISCONNECTED = 'DISCONNECTED',
  CONNECTING = 'CONNECTING',
  CONNECTED = 'CONNECTED',
  ERROR = 'ERROR'
}

export interface CameraConfig {
  resolution: string;
  fps: number;
  facingMode: 'user' | 'environment';
  bitrate: number;
  exposure: number;
  zoom: number;
}

export interface OMTStats {
  bitrate: number;
  latency: number;
  packetsLost: number;
  fps: number;
}
