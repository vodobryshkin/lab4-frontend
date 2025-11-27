<script setup>
import {useRouter} from "vue-router";
import {closeSession} from "@/utils/close_session.js";

const router = useRouter();
</script>

<template>
<button class="working-button" @click="closeSession(router)">Закрыть сессию</button>
</template>

<style scoped>

</style>