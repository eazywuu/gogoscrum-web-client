<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { userApi } from '@/api/user'
import store from '@/modules/store'

const router = useRouter()
onMounted(() => {
  userApi.logout().then(() => {
    store.remove('user')
    store.remove('remember_me')
    router.push({ name: 'Homepage' })
    document.querySelector('html').classList.remove('dark')

    // Refresh the csrf token for next login or registration
    userApi.csrf()
  })
})
</script>

<template>
  <div />
</template>
