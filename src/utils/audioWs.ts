// composables/useAudioWS.ts
import { ref, readonly } from "vue";
import { useVADRecorder } from "@/utils/slivroDetect";


export interface AudioWSOptions {
  wsUrl: string; // ws://localhost:8000/ws/audio/<userId>
  vadPositiveThreshold?: number;
  sendEvent?: (event: any) => void;
  onElseEvent?: () => Promise<void>;
}

export function useAudioWS(opts: AudioWSOptions) {
  const { wsUrl, vadPositiveThreshold, sendEvent,onElseEvent } = opts;
  let ws: WebSocket | null = null;

  const isConnected = ref(false);
  // 初始化 VAD
  const vad = useVADRecorder({
    vadPositiveThreshold,
    onPCM: (chunk) => {
      if (ws?.readyState === WebSocket.OPEN) {
        ws.send(chunk);
      }
    },
    onError: (err) => console.error("VAD error:", err),
    onElse:onElseEvent
  });
  
  const start = () => {
    if (!ws || ws.readyState !== WebSocket.OPEN) {
      ws = new WebSocket(wsUrl);
      ws.binaryType = "arraybuffer";

      ws.onopen = () => {
        isConnected.value = true;
        console.log("WS connected");
      };
      ws.onclose = () => {
        isConnected.value = false;
        console.log("WS disconnected");
      };
      ws.onerror = (e) => console.error("WS error:", e);
      ws.onmessage =(event)=>{
        // console.log(event.data);
        sendEvent?.(event.data);
      }
    }

    vad.start();
  };

  const stop = () => {
    vad.stop();
    ws?.close();
    ws = null;
  };
  return {
    start,
    stop,
    isRecording: readonly(vad.isRecording),
    isConnected: readonly(isConnected),
    isSpeaking: readonly(vad.isSpeaking),
  } as const;
}
