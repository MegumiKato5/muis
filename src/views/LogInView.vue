<template>
    <!--登录界面-->
    <div class="LoginLnterface_page">
        <div class="LoginLnterface_main_body">
            <!--头像-->
            <div class="logo"></div>
            <!--登录界面表单-->
            <form>
                <div class="input-group" v-show="input">
                    <input type="text" class="input-field" placeholder="账号" v-model="account" ref="zh">
                </div>
                <div class="input-group" v-show="input">
                    <input type="password" class="input-field" placeholder="密码" v-model="password" ref="mm">
                </div>

 <div class="input-group" v-show="!input">
                    <span class="zh">请输入你的用户</span>
                    <input type="text" class="input-field" placeholder="不超过5个字" v-model="uername" >
                </div>
                <div class="input-group" v-show="!input">
                    <span class="zh">请输入你的账号</span>
                    <input type="text" class="input-field" placeholder="任意10位数字" v-model="Registeranaccount">
                </div>

                <div class="input-group" v-show="!input">
                    <span class="zh">请输入你的密码</span>
                    <input type="password" class="input-field" placeholder="密码" v-model="RegistrationPassword" >
                </div>

                <div class="btn">
                    <div class="login-button" @click="sendData" v-show="input">
                        登录
                    </div>
                    <div class="login-button" @click="input = !input" v-show="input">
                        注册
                    </div>
                    <div class="login-button" v-show="!input" @click="input= !input " >
                        返回
                    </div>
                    <div class="login-button" v-show="!input" @click="Registr">
                        确认
                    </div>

                </div>
            </form>
        </div>
    </div>
</template>

<script>
// 1. 局部引入 axios（如果没全局挂载的话）
import axios from 'axios'

export default {
  name: 'LoginView',
  data () {
    return {
      account: '', // 定义的账号变量
      password: '', // 定义的密码变量
      input: true, // ture显示登录 false注册
      Registeranaccount: '', // 注册账号的值
      RegistrationPassword: '', // 注册密码的值
      uername: ''
    }
  },
  methods: {

    // 登录请求
    async sendData () {
      // 前置校验：避免空值提交
      if (!this.account || !this.password) {
        alert('请输入账号和密码！')
        return
      }
      try {
        // 接收 axios 返回的响应结果
        const response = await axios.post(
          'http://localhost:3000/login',
          {
            account: this.account,
            password: this.password

          }
        )

        // 打印后端返回结果
        console.log('请求成功：', response.data)
        console.log(response.data.data.id)

        this.$store.commit('user/SET_STATE', { key: 'BottomNavbar', value: true })
        this.$store.commit('user/SET_STATE', { key: 'username', value: response.data.data.name })
        this.$store.commit('user/SET_STATE', { key: 'uersrid', value: response.data.data.id })
        const date = new Date()

        const hms = `${date.getHours()}`

        this.$store.commit('user/SET_STATE', { key: 'nowtime', value: hms })

        console.log(this.$store.state.user.nowtime)

        if (response.data.code == 200) {
          this.$router.push('/HomeView')
        } else if (response.data.code != 200) {
          this.account = '账号或者密码错误'
          this.password = ''
        }
      } catch (error) {
        console.error('请求失败详情：', error)

        if (error.response) {
          alert('登录失败：' + error.response.data?.msg || '接口返回错误')
        } else if (error.request) {
          alert('登录失败：无法连接到服务器，请检查后端是否启动')
        } else {
          alert('登录失败：' + error.message)
        }
      }
    },

    // 注册请求
    async Registr () {
      if (!this.Registeranaccount || !this.RegistrationPassword) {
        alert('请输入账号和密码！')
        return
      }

      try {
        const response = await axios.post(
          'http://localhost:3000/api/Registr',
          {
            account: this.Registeranaccount,
            password: this.RegistrationPassword,
            name: this.uername
          }
        ); const res = response.data
        this.$store.commit('user/SET_STATE', { key: 'username', value: res.name })
        console.log(res.name)
        this.input = !this.input
      } catch (error) {
        console.error('请求失败详情：', error)
      }
    }

  }
}
</script>

<style lang="less" scoped>
// 基础重置：禁用全局滚动
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    // 禁用元素自身的滚动
    overflow: hidden;
}

// 给body/html加样式（穿透scoped，需用/deep/或全局样式）
// 注意：scoped样式无法作用到html/body，需加这个穿透
/deep/ html,
/deep/ body {
    width: 100%;
    height: 100%;
    overflow: hidden !important; // 强制禁用滚动
    overscroll-behavior: none; // 禁用移动端弹性滚动
    touch-action: none; // 禁用触摸相关的滚动行为
}

// 登录页面容器：占满屏幕+禁止滑动+居中
.LoginLnterface_page {
    width: 100vw;
    height: 100vh;
    min-height: 100vh;
    // 核心1：禁用容器滚动
    overflow: hidden !important;
    // 核心2：禁用移动端弹性滚动/回弹
    overscroll-behavior: none;
    // 核心3：禁用触摸操作的滚动行为
    touch-action: none;
    // 居中布局保留
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 4vw;
    // 背景图优化
    background-image: url('@/assets/Background/BCA011AC66CAED59B5434C8F83B4B330.jpg');
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
}

// 登录表单主体：自适应+居中
.LoginLnterface_main_body {
    width: 85vw;
    padding: 5.333vw;
    background-color: rgba(255, 255, 255, 0.95);
    border-radius: 3.2vw;
    box-shadow: 0 1.067vw 3.2vw rgba(0, 0, 0, 0.15);
    text-align: center;
    box-sizing: border-box;
    // 确保表单内部也不滚动
    overflow: hidden;
}

// 头像样式（不变）
.logo {
    width: 21.333vw;
    height: 21.333vw;
    max-width: 80px;
    max-height: 80px;
    margin: 0 auto 5.333vw;
    background-image: url('@/assets/Background/88F19096F33BDA8BC9D36DECF9BE88AA.png');
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    border-radius: 50%;
}

// 输入框组（不变）
.input-group {
    margin-bottom: 4vw;
}

// 输入框样式（不变）
.input-field {
    width: 100%;
    padding: 3.2vw;
    border: 1px solid #e0e0e0;
    border-radius: 2.133vw;
    box-sizing: border-box;
    transition: border-color 0.3s ease;
    font-size: 3.733vw;
    outline: none;

    &:focus {
        border-color: #1890ff;
        box-shadow: 0 0 0 0.533vw rgba(24, 144, 255, 0.1);
    }
}

// 登录按钮样式（不变）
.login-button {
    width: 100%;
    padding: 3.2vw;
    background-color: #1890ff;
    color: white;
    border: none;
    border-radius: 2.133vw;
    cursor: pointer;
    transition: background-color 0.3s ease;
    font-size: 4.267vw;
    margin-right: 5px;

    a {
        color: white;
        text-decoration: none;
        display: block;
    }

    &:hover {
        background-color: #096dd9;
    }
}

// 响应式断点（不变）
@media screen and (min-width: 768px) {
    .LoginLnterface_main_body {
        padding: 20px;
        border-radius: 12px;
    }

    .logo {
        margin-bottom: 20px;
    }

    .input-group {
        margin-bottom: 15px;
    }

    .input-field {
        padding: 12px;
        font-size: 14px;
        border-radius: 8px;
    }

    .login-button {
        padding: 12px;
        font-size: 16px;
        border-radius: 8px;
    }
}

@media screen and (max-width: 320px) {
    .LoginLnterface_page {
        padding: 2vw;
    }

    .LoginLnterface_main_body {
        width: 90vw;
    }

    .input-field {
        font-size: 4vw;
    }

    .login-button {
        font-size: 4.5vw;
    }
}

.btn {
    display: flex;
}

.zh {
    font-size: 2.67vw;
    float: left;
}
</style>
