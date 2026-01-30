// StreamParser.ts
export class StreamParser {
  private textBuffer = ""; 
  private eventBuffer = "";
  private currentEvent = "";
  private currentData = "";
  private processedEvent = false;
  
  constructor(private onUpdate: (text: string) => void) {}

  feed(chunk: string) {
    this.eventBuffer += chunk;
    
    const lines = this.eventBuffer.split('\n');
    this.eventBuffer = lines.pop() || "";
    
    for (const line of lines) {
      const trimmed = line.trim();
      
      if (!trimmed) {
        if (this.currentEvent === 'message' && this.currentData && !this.processedEvent) {
          try {
            const data = JSON.parse(this.currentData);
            if (data.content && typeof data.content === 'string') {
              this.textBuffer += data.content;
              this.onUpdate(this.textBuffer);
              this.processedEvent = true;
            }
          } catch (e) {
            console.error('解析 JSON 失败:', this.currentData, e);
          }
        } else if (this.currentEvent === 'done') {
          this.processedEvent = true;
        }
        this.currentEvent = '';
        this.currentData = '';
      } else if (trimmed.startsWith('event:')) {
        this.currentEvent = trimmed.slice(6).trim();
        this.processedEvent = false;
      } else if (trimmed.startsWith('data:')) {
        this.currentData = trimmed.slice(5).trim();
      }
    }
  }
  
  end() {
    if (this.eventBuffer.trim()) {
      this.feed(this.eventBuffer);
    }
  }
}
