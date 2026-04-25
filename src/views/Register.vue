<template>
  <div class="register-wrap">
    <div class="register-card">
      <!-- 标题 -->
      <div class="title-box">
        <h2>新規登録</h2>
        <p>ようこそ、異世界へ</p>
      </div>

      <!-- 表单 -->
      <form class="form-box">
        <div class="input-item">
          <input
            type="text"
            v-model="form.name"
            placeholder="请输入昵称"
          />
        </div>

        <div class="input-item">
          <input
            type="tel"
            v-model="form.phone"
            placeholder="请输入手机号"
          />
        </div>

        <div class="input-item code-row">
          <input
            type="text"
            v-model="form.code"
            placeholder="验证码"
            class="code-input"
          />
          <button type="button" class="code-btn">獲得</button>
        </div>

        <div class="input-item">
          <input
            type="password"
            v-model="form.pwd"
            placeholder="设置密码"
          />
        </div>

        <div class="input-item">
          <input
            type="password"
            v-model="form.confirmPwd"
            placeholder="确认密码"
          />
        </div>

        <!-- 协议 -->
        <div class="agree-box">
          <input type="checkbox" v-model="agree" id="agree" />
          <label for="agree">
            同意<span>用户規約</span>與<span>プライバシーポリシー</span>
          </label>
        </div>

        <!-- 注册按钮 -->
        <button
          type="button"
          class="submit-btn"
          :class="{ disabled: !agree }"
        >
          登録する
        </button>
      </form>

      <div class="to-login">
        已有账号？<span>ログイン</span>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'RegisterAnime',
  data () {
    return {
      form: {
        name: '',
        phone: '',
        code: '',
        pwd: '',
        confirmPwd: ''
      },
      agree: false
    }
  }
}
</script>

<style lang="less" scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
html {
  font-size: 26.6667vw;
}
body {
  font-family: "PingFang SC", "Microsoft YaHei", sans-serif;
}

/* 背景 + 整体布局 */
.register-wrap {
  width: 100%;
  min-height: 100vh;
  padding: 0.2rem;
  background: linear-gradient(135deg, #f5c1e2 0%, #c1c7ff 50%, #a7efff 100%);
  display: flex;
  align-items: center;
  justify-content: center;
}

/* 卡片 */
.register-card {
  width: 100%;
  max-width: 3.2rem;
  background: rgba(255, 255, 255, 0.85);
  border-radius: 0.32rem;
  padding: 0.4rem 0.3rem;
  box-shadow: 0 0.1rem 0.3rem rgba(180, 120, 255, 0.2);
  backdrop-filter: blur(6px);
  border: 1px solid rgba(255, 255, 255, 0.3);
}

/* 标题 */
.title-box {
  text-align: center;
  margin-bottom: 0.4rem;
}
.title-box h2 {
  font-size: 0.36rem;
  color: #7a67ee;
  font-weight: bold;
  margin-bottom: 0.08rem;
}
.title-box p {
  font-size: 0.14rem;
  color: #b399f5;
}

/* 表单项 */
.form-box {
  width: 100%;
}
.input-item {
  margin-bottom: 0.24rem;
}
.input-item input {
  width: 100%;
  height: 0.8rem;
  border-radius: 0.4rem;
  border: 1px solid #e2d9ff;
  padding: 0 0.24rem;
  font-size: 0.24rem;
  color: #666;
  background: #fbf8ff;
  outline: none;
}
.input-item input:focus {
  border-color: #b399f5;
  background: #fff;
}

/* 验证码行 */
.code-row {
  display: flex;
  justify-content: space-between;
  gap: 0.16rem;
}
.code-input {
  flex: 1;
}
.code-btn {
  width: 1.2rem;
  height: 0.8rem;
  border-radius: 0.4rem;
  background: linear-gradient(90deg, #9e8bf7, #c199f5);
  color: #fff;
  border: none;
  font-size: 0.22rem;
}

/* 协议 */
.agree-box {
  display: flex;
  align-items: center;
  font-size: 0.2rem;
  color: #888;
  margin-bottom: 0.3rem;
}
.agree-box input {
  margin-right: 0.1rem;
  transform: scale(0.9);
}
.agree-box span {
  color: #7a67ee;
}

/* 按钮 */
.submit-btn {
  width: 100%;
  height: 0.84rem;
  border-radius: 0.42rem;
  background: linear-gradient(90deg, #7a67ee, #a567ee);
  color: #fff;
  font-size: 0.28rem;
  border: none;
  box-shadow: 0 0.06rem 0.16rem rgba(122, 103, 238, 0.3);
}
.submit-btn.disabled {
  background: #ccc;
  box-shadow: none;
  pointer-events: none;
}

/* 去登录 */
.to-login {
  text-align: center;
  margin-top: 0.24rem;
  font-size: 0.22rem;
  color: #999;
}
.to-login span {
  color: #7a67ee;
}
</style>
