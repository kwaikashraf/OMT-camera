
import { TransportStatus, OMTStats } from '../types';

export class OMTService {
  private status: TransportStatus = TransportStatus.DISCONNECTED;
  private stats: OMTStats = { bitrate: 0, latency: 0, packetsLost: 0, fps: 0 };
  private onStatusChange?: (status: TransportStatus) => void;
  private onStatsUpdate?: (stats: OMTStats) => void;
  private intervalId?: number;

  constructor(
    onStatusChange: (status: TransportStatus) => void,
    onStatsUpdate: (stats: OMTStats) => void
  ) {
    this.onStatusChange = onStatusChange;
    this.onStatsUpdate = onStatsUpdate;
  }

  async connect(targetUrl: string) {
    this.updateStatus(TransportStatus.CONNECTING);
    
    // Simulate connection delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    this.updateStatus(TransportStatus.CONNECTED);
    this.startStatsLoop();
  }

  disconnect() {
    this.updateStatus(TransportStatus.DISCONNECTED);
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  private updateStatus(status: TransportStatus) {
    this.status = status;
    this.onStatusChange?.(status);
  }

  private startStatsLoop() {
    this.intervalId = window.setInterval(() => {
      this.stats = {
        bitrate: 8.5 + Math.random() * 3,
        latency: 15 + Math.random() * 10,
        packetsLost: Math.random() < 0.1 ? 1 : 0,
        fps: 30 + (Math.random() > 0.5 ? 0 : 0)
      };
      this.onStatsUpdate?.(this.stats);
    }, 1000);
  }
}
