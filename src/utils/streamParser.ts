// StreamParser.ts
export class StreamParser {
  private textBuffer = ""; // 累积 AI 文字
  constructor(private onUpdate: (text: string) => void) {}

  feed(chunk: string) {
    const lines = chunk
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);

    let content = "";
    let isMessage = false;

    for (const line of lines) {
      if (line.startsWith("event:")) {
        isMessage = line === "event: message";
      } else if (line.startsWith("data:") && isMessage) {
        try {
          const data = JSON.parse(line.slice(5).trim());
          if (data.content && typeof data.content === "string") {
            content += data.content;
          }
        } catch {
          // 忽略无法解析的 data
        }
      }
    }
    if (content) {
      this.textBuffer += content; // 累积内容
      this.onUpdate(this.textBuffer); // 触发 UI 更新
    }
  }
  end() {
    if (this.textBuffer) {
      this.onUpdate(this.textBuffer);
      this.textBuffer = "";
    }
  }
}
