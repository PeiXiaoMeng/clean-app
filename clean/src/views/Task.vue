<script setup lang="ts">
import { ref, onMounted } from 'vue'
import Login from '../components/login.vue'
import completeIcon from '../assets/complete-icon.png'
import complete from '../assets/complete.png'

interface Task {
  id: number
  title: string
  completed: boolean
  removing?: boolean // 标记动画中
}

const list = ref<Task[]>([])

function completeTask(item: Task) {
  item.completed = true
  item.removing = true
  // 动画持续 500ms，之后移除
  setTimeout(() => {
    list.value = list.value.filter(t => t.id !== item.id)
  }, 500)
}

const showLogin = ref(false)

onMounted(() => {
  console.log('Task component mounted')
})
</script>

<template>  
  <div class="task">
    <div class="header">
      <div class="header__left">
        <span class="header__text" data-delay="0">今</span>
        <span class="header__text" data-delay="1">日</span>
        <span class="header__text" data-delay="2">待</span>
        <span class="header__text" data-delay="3">办</span>
      </div>
      <div class="header__right">
        <div class="header__item" @click="showLogin = true">
          <img src="../assets/add.png" alt="">
        </div>
        <div class="header__item">
          <img src="../assets/setting.png" alt="">
        </div>
      </div>
    </div>
    <div class="container">
      <ul class="container__ul" v-if="list && list.length">
        <li
          v-for="item in list"
          :key="item.id"
          class="container__li"
          :class="{ 'container__li--removing': item.removing }"
        >
          <span>{{ item.title }}</span>
          <img
            class="container__complete"
            :src="item.completed ? completeIcon : complete"
            alt=""
            @click="!item.completed && completeTask(item)"
          >
        </li>
      </ul>
      <div v-else class="container__noData">
        <img class="" src="../assets/no-data.jpg" alt="">
        <span>暂无待办事项</span>
      </div>
    </div>
    <Login v-model="showLogin" />
  </div>
</template>

<style scoped lang="less">
@keyframes fadeIn {
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.task {
  width: 100vw;
  background-color: rgb(236, 234, 234);
  min-height: 100vh;
  overflow-x: hidden;
  position: relative;

  .header {
    width: calc(100% - 24px);
    height: 80px;
    background-color: rgb(236, 234, 234);
    border-bottom: 1px solid rgb(185, 184, 184);
    font-size: 20px;
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    padding: 0px 12px;
    position: fixed;
    z-index: 20;

    &__left {
      line-height: 80px;
      color: #000;
      font-size: 28px;
      font-weight: bold;
      font-family: "Lucida Console", "Courier New", monospace;
      display: flex;
      justify-content: flex-end; /* 文字从右开始 */
    }

    &__text {
      opacity: 0; /* 初始状态不透明度为0，即文字不可见 */
      animation: fadeIn 1s forwards; /* 应用fadeIn动画，持续1秒，结束后保持最终状态 */
    }

    &__text:nth-child(1) { animation-delay: 0s; }
    &__text:nth-child(2) { animation-delay: 1s; }
    &__text:nth-child(3) { animation-delay: 2s; }
    &__text:nth-child(4) { animation-delay: 3s; }

    &__right {
      display: flex;
      gap: 12px;
    }

    &__item {
      width: 48px;
      height: 48px;
      background-color: #f7f5f5;
      border: 1px solid #fff;
      border-radius: 50%;
      display: flex;
      justify-content: center;
      align-items: center;
      transition: transform 0.5s ease; /* 平滑过渡效果 */
          img {
            width: 32px;
            height: 32px;
          }
    }
    &__item:hover {
      transform: rotate(90deg); /* 鼠标悬浮时旋转90度 */
      cursor: pointer;
    }
  }

  .container {
    margin-top: 110px;
    &__ul {
        width: 80%;
        overflow-x: hidden;
        display: flex;
        flex-direction: column;
        align-items: center;
        position: absolute;
        margin-left: 10%;
        padding-bottom: 60px;
    }

    &__li {
      width: calc(100% - 24px);
      height: 60px;
      background-color: #a77d31;
      color: #fff;
      border-radius: 8px;
      margin-top: 12px;
      display: flex;
      align-items: center;
      padding: 0px 12px;
      font-size: 18px;
      transition: transform 0.3s ease, box-shadow 0.3s ease, opacity 0.5s;
      cursor: pointer;
      opacity: 1;
      transform: translateX(0);

      &.container__li--removing {
        opacity: 0;
        transform: translateX(100px);
        pointer-events: none;
      }
    }

    &__complete {
      width: 30px;
      height: 30px;
      margin-left: auto;
      transition: filter 0.3s;
      cursor: pointer;
    }

    &__noData {
        width: 100%;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        margin-top: 160px;
    
        img {
            width: 340px;
            border-radius: 50%;
        }

        span {
            font-size: 24px;
            color: #888;
        }
    }
  }
}
</style>