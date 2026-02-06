<script setup lang="ts">
const props = defineProps<{
  modelValue: boolean
  title?: string
  btnText?: string
}>()
const emits = defineEmits(['update:modelValue'])

function close() {
  emits('update:modelValue', false)
}
</script>

<template>
  <transition name="slide-up">
    <div v-if="modelValue">
      <div class="cn-dialog-mask" @click="close"></div>
      <div class="cn-dialog" @click.stop>
        <div class="cn-dialog__header">
          <div class="cn-dialog__closeBox" @click="close">
            <img class="cn-dialog__close" src="../assets/close.png" alt="">
          </div>
          <div class="cn-dialog__title">{{ title || '默认标题' }}</div>
          <div class="cn-dialog__save">{{ btnText || '确定' }}</div>
        </div>
        <slot />
      </div>
    </div>
  </transition>
</template>

<style scoped lang="less">
.cn-dialog {
  position: fixed;
  left: 0;
  bottom: 0;
  width: 100vw;
  height: 90vh;
  background-color: rgb(236, 234, 234);
  border-radius: 32px 32px 0 0;
  box-shadow: 0 -2px 16px rgba(0,0,0,0.08);
  z-index: 100;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  animation: slideUpIn 0.3s;

  &__header {
    width: 100%;
    height: 80px;
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }

  &__closeBox {
    width: 48px;
    height: 48px;
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    background-color: #f7f5f5;
    border: 1px solid #fff;
    border-radius: 50%;
    margin-left: 24px;
  }

  &__close {
    width: 24px;
    height: 24px;
    cursor: pointer;
  }

  &__title {
    font-size: 24px;
    font-weight: bold;
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
  }

  &__save {
    margin-right: 24px;
    width: 80px;
    height: 48px;
    color: #fff;
    background-color: #a77d31;
    border-radius: 24px;
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    font-size: 18px;
  }
}

.cn-dialog-mask {
  position: fixed;
  left: 0; top: 0; right: 0; bottom: 0;
  background: rgba(0,0,0,0.8);
  z-index: 99;
}

/* 面板动画 */
@keyframes slideUpIn {
  from {
    transform: translateY(100%);
  }
  to {
    transform: translateY(0);
  }
}
.slide-up-enter-active,
.slide-up-leave-active {
  transition: transform 0.3s cubic-bezier(.4,0,.2,1), opacity 0.3s;
}
.slide-up-enter-from,
.slide-up-leave-to {
  transform: translateY(100%);
  opacity: 0;
}
.slide-up-enter-to,
.slide-up-leave-from {
  transform: translateY(0);
  opacity: 1;
}
</style>