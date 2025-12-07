<!-- <template>
    <FloatingBallsVue/>
</template>
<script setup lang="ts">
import { FloatingBallsVue, RecordVoiceVue } from '@/components';
</script>
<style lang="scss" scoped>
</style> -->

<template>
  <div class="container">
    <ConversationVue class="conversation" :messages="messages" />
  </div>
  <ChatBoxVue
  @send="handleSendMessage" 
  />
  <RecordVoiceDetectVue @responseText="handleResponseText" />
</template>
<script lang="ts" setup>
import { ref } from "vue";
import { ChatBoxVue } from "@/components";
import { ConversationVue } from "@/components";
import type { Message } from "@/components/Conversation.vue";
import { RecordVoiceDetectVue } from "@/components";
// 模拟对话数据
const texts = ref("");
const handleResponseText = (message: any) => {
  console.log(typeof message);
  texts.value = dealTextBuffer(texts.value, JSON.parse(message));
  console.log(texts.value);
};
const dealTextBuffer = (currentText: string, message: any): any => {
  const data = message.data;
  // console.log(data);
  const isEnd = data.cn.st.ed;
  // console.log(isEnd);
  const words = data.cn.st.rt.flatMap((rt) => rt.ws.flatMap((ws) => ws.cw.map((cw) => cw.w)));
  // console.log(words);
  // 如果是新的句子或者上一个句子已经结束，则替换文本后面加空格表示结束
  if (isEnd) {
    const lastPeriodIndex = currentText.lastIndexOf(" ");
    const lastSentenceStart = currentText.lastIndexOf(" ", lastPeriodIndex);
    if (lastSentenceStart !== -1) {
      return currentText.substring(0, lastSentenceStart + 1) + words.join("") + " ";
    } else {
      return words.join("") + " ";
    }
  } else {
    //不加空格
    const lastPeriodIndex = currentText.lastIndexOf(" ");
    const lastSentenceStart = currentText.lastIndexOf(" ", lastPeriodIndex);
    if (lastSentenceStart !== -1) {
      return currentText.substring(0, lastSentenceStart + 1) + words.join("");
    } else {
      return words.join("");
    }
  }
};

// // 示例使用
// const message1 = {"data":{"seg_id":4,"cn":{"st":{"rt":[{"ws":[{"cw":[{"sc":0.0,"w":"，","wp":"p","rl":"0","wb":1,"wc":0.0,"we":1}],"wb":1,"we":1},{"cw":[{"sc":0.0,"w":"柔情","wp":"n","rl":"0","wb":1,"wc":0.0,"we":51}],"wb":1,"we":51},{"cw":[{"sc":0.0,"w":"绰","wp":"n","rl":"0","wb":51,"wc":0.0,"we":101}],"wb":51,"we":101},{"cw":[{"sc":0.0,"w":"态","wp":"n","rl":"0","wb":101,"wc":0.0,"we":151}],"wb":101,"we":151},{"cw":[{"sc":0.0,"w":"未","wp":"n","rl":"0","wb":157,"wc":0.0,"we":188}],"wb":157,"we":188},{"cw":[{"sc":0.0,"w":"余","wp":"n","rl":"0","wb":189,"wc":0.0,"we":208}],"wb":189,"we":208},{"cw":[{"sc":0.0,"w":"余","wp":"n","rl":"0","wb":209,"wc":0.0,"we":248}],"wb":209,"we":248}]}],"type":"0","bg":1760,"ed":4430}},"ls":false},"msg_type":"result","res_type":"asr"};
// texts.value=dealTextBuffer(texts.value, message1)
// console.log( texts.value);
const messages = ref<Array<Message>>([
  {
    role: "ai",
    content: "你好！欢迎参加今天的面试。我是你的面试官AI，让我们开始吧。",
    time: "10:30",
  },
  {
    role: "user",
    content: "你好！我很高兴能参加这次面试。",
    time: "10:31",
  },
  {
    role: "ai",
    content: "请介绍一下你在项目中遇到的技术挑战以及你是如何解决的？",
    time: "10:31",
  },
  {
    role: "ai",
    content: "你好！欢迎参加今天的面试。我是你的面试官AI，让我们开始吧。",
    time: "10:30",
  },
  {
    role: "user",
    content: "你好！我很高兴能参加这次面试。",
    time: "10:31",
  },
  {
    role: "ai",
    content: "请介绍一下你在项目中遇到的技术挑战以及你是如何解决的？",
    time: "10:31",
  },
  {
    role: "ai",
    content: "你好！欢迎参加今天的面试。我是你的面试官AI，让我们开始吧。",
    time: "10:30",
  },
  {
    role: "user",
    content: "你好！我很高兴能参加这次面试。",
    time: "10:31",
  },
  {
    role: "ai",
    content: "请介绍一下你在项目中遇到的技术挑战以及你是如何解决的？",
    time: "10:31",
  },
  {
    role: "user",
    content: "你好！我很高兴能参加这次面试。",
    time: "10:31",
  },
  {
    role: "ai",
    content: "请介绍一下你在项目中遇到的技术挑战以及你是如何解决的？",
    time: "10:31",
  },
  {
    role: "ai",
    content: "你好！欢迎参加今天的面试。我是你的面试官AI，让我们开始吧。",
    time: "10:30",
  },
  {
    role: "user",
    content: "你好！我很高兴能参加这次面试。",
    time: "10:31",
  },
  {
    role: "ai",
    content: "请介绍一下你在项目中遇到的技术挑战以及你是如何解决的？",
    time: "10:31",
  },
]);
</script>
<style scoped>
.container {
  height: 70vh;
  width: 100%;
  display: flex;
  justify-content: center;
  border: 1px solid black;
  align-items: center;
}
.conversation {
  border: 1px solid rgb(255, 0, 0);
  height: 80%;
  width: 60%;
}
</style>
<!-- 
<template>
  <el-card style="width: 400px; margin: 100px auto">
    <template #header>
      <div style="text-align: center">用户登录</div>
    </template>

    <el-form :model="form" label-width="60px">
      <el-form-item label="账号">
        <el-input v-model="form.username" placeholder="6/7/8位数字" />
      </el-form-item>
      <el-form-item label="密码">
        <el-input
          v-model="form.password"
          type="password"
          placeholder="密码"
          show-password
        />
      </el-form-item>

      <el-button type="primary" style="width: 100%" @click="handleLogin">
        登录
      </el-button>


      <div v-if="welcome" style="margin-top: 15px; text-align: center; color: #409eff">
        {{ welcome }}
      </div>
    </el-form>
  </el-card>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import axios from 'axios'

const form = reactive({
  username: '',
  password: ''
})
const welcome = ref('')

async function handleLogin() {
  if (!form.username || !form.password) {
    ElMessage.warning('请填写完整')
    return
  }

  try {
    const { data: res } = await axios.post(
      'http://localhost:8080/duser/login',
      new URLSearchParams({ username: form.username, password: form.password })
    )

    if (res.code !== 0) {
    ElMessage.error(res.message || '登录失败')
      return
    }

    /* 成功：存 token + 显示欢迎语 */
    localStorage.setItem('token', res.data.jwt)
    const user = res.data.user
    const map = { admin: '管理员', teacher: '老师', student: '同学' }
    welcome.value = `你好，${user.nickname} ${map[user.userType] || ''}！`
  } catch (e) {
    ElMessage.error('网络错误或服务器异常')
  }
}
</script> -->
