<script setup lang="ts">
import { ref } from 'vue'
import cnDialog from '../ui-kits/cn-dialog.vue'

const props = defineProps<{
  modelValue: boolean
}>()
const emits = defineEmits(['update:modelValue'])

const newTitle = ref('')
function saveTask() {
  // ...保存逻辑...
  emits('update:modelValue', false)
}
function closePanel() {
  emits('update:modelValue', false)
}
</script>

<template>
    <cn-dialog :modelValue="modelValue" @update:modelValue="emits('update:modelValue', $event)" title="去登录" btnText="确定">
        <!-- <div class="add-panel__title">新建待办任务</div>
        <input class="add-panel__input" v-model="newTitle" placeholder="请输入任务标题" @keyup.enter="saveTask" />
        <div class="add-panel__actions">
            <button class="add-panel__btn" @click="closePanel">取消</button>
            <button class="add-panel__btn add-panel__btn--primary" @click="saveTask">保存</button>
        </div> -->
        <div class="login-dialog">
            <div class="login-logo">
                <img src="../assets/logo3.jpg" alt="">
                <span>可诺笔记</span>
            </div>
            <div class="login-item">
                <!-- <span>账号</span> -->
                <input type="text" placeholder="账号">
            </div> 
            <div class="login-item">
                <!-- <span>账号</span> -->
                <input type="text" placeholder="密码">
            </div> 
        </div>
    </cn-dialog>
</template>

<style scoped lang="less">
.login-dialog {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 16px;

    .login-logo {
        width: 300px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        margin-top: 40px;
        margin-bottom: 100px;
        img {
            width: 150px;
        }
        span {
            font-size: 24px;
            color: #000;
            font-weight: bold;
        }
    }

    .login-item {
        display: flex;
        flex-direction: row;
        align-items: center;
        margin-bottom: 16px;
        width: 72vw;

        span {
            width: 60px;
            font-size: 16px;
        }

        input {
            flex: 1;
            height: 32px;
            font-size: 16px;
            padding: 4px 8px;
            border: 1px solid #ccc;
            border-radius: 4px;
        }
    }
}
</style>