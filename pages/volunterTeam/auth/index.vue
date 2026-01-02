<script lang="ts" setup>
import { useLoginUser } from '@@/queries/auth/user'
import type { LoginData } from '@@/models/loginResponseModel'
import type { UserModel } from '~/models/userModel'

const router = useRouter()

const userLoginFunction = async (userData: UserModel) => {
  const { data, status } = await useLoginUser(userData)
  if (status.value === 'success') {
    const loginData = data.value as LoginData
    router.push('/volunterTeam/dashboard')

    return { success: true, role: 'volunterTeam', id: loginData.data.team.id, token: loginData.data.token, name: loginData.data.team.full_name, email: loginData.data.team.email }
  } else {
    return { success: false }
  }
}
</script>

<template>
  <div class="w-full bg-white text-black h-dvh flex flex-col md:flex-row">
    <Auth :login-function="userLoginFunction">
      <p class="text-lg md:text-3xl font-bold text-black mt-16">
        Team Manager Login
      </p>
      <p class="text-[#868686] pt-3">
        Enter your Email and Password
      </p>
    </Auth>
    <div class="w-1/2 bg-primary md:grid hidden h-screen place-items-center">
      <img
        src="../../../public/SuperAminLogin.png"
        loading="lazy"
        class="w-full md:w-xl"
      >
    </div>
  </div>
</template>
