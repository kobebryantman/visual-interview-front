// StreamParser.ts
export class StreamParser {
  private textBuffer = ""; 
  private eventBuffer = ""; // SSE 事件缓冲区
  private currentEvent = ""; // 当前事件类型
  private currentData = ""; // 当前数据
  
  constructor(private onUpdate: (text: string) => void) {}

  feed(chunk: string) {
    this.eventBuffer += chunk;
    
    const lines = this.eventBuffer.split('\n');
    this.eventBuffer = lines.pop() || ""; // 保留最后一行（可能不完整）
    
    for (const line of lines) {
      const trimmed = line.trim();
      
      if (!trimmed) {
        // 空行表示事件结束
        if (this.currentEvent === 'message' && this.currentData) {
          try {
            const data = JSON.parse(this.currentData);
            if (data.content && typeof data.content === 'string') {
              this.textBuffer += data.content;
              this.onUpdate(this.textBuffer);
            }
          } catch (e) {
            console.error('解析 JSON 失败:', this.currentData, e);
          }
        }
        this.currentEvent = '';
        this.currentData = '';
      } else if (trimmed.startsWith('event:')) {
        this.currentEvent = trimmed.slice(6).trim();
      } else if (trimmed.startsWith('data:')) {
        this.currentData = trimmed.slice(5).trim();
      }
    }
  }
  
  end() {
    if (this.eventBuffer.trim()) {
      this.feed(this.eventBuffer);
    }
    if (this.textBuffer) {
      this.onUpdate(this.textBuffer);
      this.textBuffer = "";
    }
  }
}
