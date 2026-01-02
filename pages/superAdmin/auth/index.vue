<script lang="ts" setup>
import { useLoginSuperAdmin } from '@@/queries/auth/admin'
import type { LoginData } from '@@/models/loginResponseModel'
import type { UserModel } from '~/models/userModel'

const router = useRouter()
const userLoginFunction = async (userData: UserModel) => {
  const { data, status } = await useLoginSuperAdmin(userData)
  if (status.value === 'success') {
    const loginData = data.value as LoginData
    const token = loginData.data.token
    router.push('./dashboard')

    return { success: true, role: loginData.data.government.role, token, email: loginData.data.government.email }
  } else {
    return { success: false }
  }
}
</script>

<template>
  <div class="w-full bg-white text-black h-dvh flex flex-col md:flex-row">
    <Auth :login-function="userLoginFunction">
      <p class="text-lg md:text-2xl font-bold text-black mt-16">
        Admin Login
      </p>
      <p class="text-[#868686] pt-3">
        Enter your Email and Password
      </p>
      <template #button>
        <NuxtLink
          to="/auth/user/register"
          class="font-bold cursor-pointer text-primary hover:underline"
        >Sign in</NuxtLink>
      </template>
    </Auth>
    <div class="w-1/2 bg-primary md:grid hidden h-screen place-items-center">
      <img
        src="/SuperAminLogin.png"
        loading="lazy"
        class="w-full md:w-xl"
      >
    </div>
  </div>
</template>
