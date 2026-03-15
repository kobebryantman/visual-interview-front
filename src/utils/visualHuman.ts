import AvatarPlatform, { PlayerEvents, SDKEvents } from "./avatar-sdk-web_3.1.1.1011/index.js";

class VisualHuman {
  avatarPlatform: AvatarPlatform;
  player: any;
  constructor() {
    this.avatarPlatform = new AvatarPlatform();
    this.player = this.avatarPlatform.player || this.avatarPlatform.createPlayer();
    this.setGlobalParamsFunction();
    this.setApiInfoFunction();
    this.setLisenerParams();
  }
  private setApiInfoFunction = () => {
    this.avatarPlatform.setApiInfo({
      appId: "776070e8", //（必传）到交互平台-接口服务中获取，appid需要发布后使用
      apiKey: "c3a23c939a3a190197ba8c1140b9e57f", //（必传）到交互平台-接口服务中获取
      apiSecret: "ODBmOGI4NDQwYjVlYTk3MTM2OTNkMGY3", //（必传）到交互平台-接口服务中获取
      sceneId: "290854353500246016", //（必传）到交互平台-接口服务中获取，传入“接口服务ID”
      serverUrl: "wss://avatar.cn-huadong-1.xf-yun.com/v1/interact", //(必传)接口地址
    });
  };

  private setGlobalParamsFunction = () => {
    this.avatarPlatform.setGlobalParams({
      stream: {
        protocol: "xrtc", //（必传）实时视频协议，支持webrtc/xrtc，其中只有xrtc支持透明背景，需参数alpha传1
        alpha: 1, //是否开启透明背景，0关闭1开始，需配合protocol=xrtc使用
      },
      avatar: {
        avatar_id: "110592043",
        width: 1000,
        height: 780,
      },
      tts: {
        vcn: "x4_yuexiaoni_assist", //（必传）授权的声音资源id，到交互平台-接口服务-声音列表中获取已授权的声音
      },
    });
  };

  private async setLisenerParams() {
    this.avatarPlatform
      .on(SDKEvents.connected, (initResp: any) => {
        // 获取到拉流地址
        console.log("虚拟人SDK事件: connected", initResp);
      })
      .on(SDKEvents.stream_start, () => {
        // 引擎侧 首帧 推流开始 （注意：不代表端侧已经开始有画面！）
        console.log("虚拟人SDK事件: stream_start - 开始推流");
      })
      //   .on(SDKEvents.disconnected, (err: any) => {
      //     setLoading(false);
      //     console.log("sdk event: disconnected");
      //     if (err) {
      //       // 因为异常 而导致的断开！ 此处可以进行 提示通知等
      //       console.error("ws link disconnected because of Error");
      //       console.error(e.code, e.message, e.name, e.stack);
      //     }
      //   })
      .on(SDKEvents.asr, (asrData: any) => {
        // 监听到语音的识别结果（asr）
        console.log("sdk event: asr", asrData);
      })
      .on(SDKEvents.nlp, (nlpData: any) => {
        // 监听到大模型语义理解结果（nlp）
        console.log("sdk event: nlp", nlpData);
      })
      .on(SDKEvents.frame_start, (frameData: any) => {
        //监听到开始说话的推流首帧
        console.log("sdk event: frameBegin", frameData);
      })
      .on(SDKEvents.tts_duration, (sessionData: any) => {
        //监听到语音合成用时时长。
        console.log("sdk event: duration", sessionData);
      })
      .on(SDKEvents.frame_stop, (frameData: any) => {
        //监听到结束说话的末尾帧
        console.log("sdk event: frameEnd", frameData);
      })
      .on(SDKEvents.error, (error: any) => {
        //监听到错误信息
        console.log("sdk event: error", error);
      })
      .on(SDKEvents.action_start, (actionData: any) => {
        //监听到开始动作的推流首帧
        console.log("sdk event: actionBegin", actionData);
      })
      .on(SDKEvents.action_stop, (actionData: any) => {
        //监听到结束动作的末尾帧
        console.log("sdk event: actionEnd", actionData);
      });
  }
  public start = (wrapper?: HTMLDivElement) => {
    this.avatarPlatform
      .start({
        //启动虚拟人，将视频流自动填充至class为wrapper的div中，该div必须具备大小
        wrapper: wrapper || document.querySelector(".wrapper") as HTMLDivElement,
      })
      .then(() => {
        console.log("connected &&  stream play successfully");
        // 注意这里仅是流可以播放， 如果是进页面在用户未交互网页时，代码自动连，
        // 第三步骤 player实例 可能收到PlayerEvents.playNotAllowed事件。
        // 您需要交互层面再次用户点击网页 并主动调用 player.resume() 恢复播放！！
        // 原因：受限于浏览器的自动播放策略
      })
      .catch((e: any) => {
        // 连接或者流失败，会话停止。
        console.error(e.code, e.message, e.name, e.stack);
      });
  };

  public setText = (text: string) => {
    this.avatarPlatform
      .writeText(text, {
        nlp: false, //nlp语义理解，false为关闭，true为开启
        air: {
          air: 1, //启用自动动作
          add_nonsemantic: 1, //自动添加无指向动作
        },
      })
      .catch((e) => {
        console.error("虚拟人文字驱动失败:", e);
      });
  };

  // 流式文字驱动 - 每次新段落调用一次，会中断之前的动作
  public setTextStream = (text: string, isFirst: boolean = false) => {
    this.avatarPlatform
      .writeText(text, {
        nlp: false,
        air: {
          air: 1,
          add_nonsemantic: 1,
        },
        avatar_dispatch: isFirst ? { interactive_mode: 1 } : { interactive_mode: 0 },
      })
      .catch((e) => {
        console.error("虚拟人流式驱动失败:", e);
      });
  };

  // 中断当前动作
  public interrupt = () => {
    this.avatarPlatform.interrupt();
  };

  public stop = () => {
    this.avatarPlatform.stop();
  }
  public destroy = () => {
    this.avatarPlatform.destroy();
  }
}

export default VisualHuman;
