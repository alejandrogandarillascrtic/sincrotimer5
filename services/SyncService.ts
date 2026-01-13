
import { SharedState } from '../types';

/**
 * NOTE: In a production environment, this would interact with 
 * a real-time database like Firebase or Supabase. 
 * For this implementation, we use BroadcastChannel to synchronize 
 * between browser tabs and LocalStorage for persistence.
 */

const STORAGE_KEY = 'sincro_timer_shared_state';
const CHANNEL_NAME = 'sincro_timer_sync_channel';

class SyncService {
  private channel: BroadcastChannel;
  private listeners: ((state: SharedState) => void)[] = [];

  constructor() {
    this.channel = new BroadcastChannel(CHANNEL_NAME);
    this.channel.onmessage = (event) => {
      this.notify(event.data);
    };
  }

  public getState(): SharedState {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
    return {
      startTime: null,
      isRunning: false,
    };
  }

  public updateState(newState: SharedState) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newState));
    this.channel.postMessage(newState);
    this.notify(newState);
  }

  public subscribe(callback: (state: SharedState) => void) {
    this.listeners.push(callback);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== callback);
    };
  }

  private notify(state: SharedState) {
    this.listeners.forEach((l) => l(state));
  }
}

export const syncService = new SyncService();
