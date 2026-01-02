<script setup lang="ts">
import { useGetEmployeeProfile, useUpdateEmployeeProfile } from '@@/queries/financeEmployee/profile'

const toast = useToast()
const { data, refresh } = useGetEmployeeProfile()

onMounted(() => refresh())

const form = reactive({
  full_name: '',
  email: '',
  phone: '',
  address: '',
  image: null as File | null,
})

watchEffect(() => {
  if (data.value?.data) {
    Object.assign(form, data.value.data)
  }
})

const onFileChange = (e: Event) => {
  const t = e.target as HTMLInputElement
  if (t.files?.[0]) form.image = t.files[0]
}

const submit = async () => {
  const fd = new FormData()
  fd.append('full_name', form.full_name)
  fd.append('email', form.email)
  fd.append('phone', form.phone)
  fd.append('address', form.address)
  if (form.image) fd.append('image', form.image)

  await useUpdateEmployeeProfile(fd)
  toast.add({ title: 'Profile updated', color: 'success' })
  await refresh()
}
</script>

<template>
  <div class="mx-auto bg-white min-h-screen min-w-full">
    <FinanceEmployeNavBar />
    <h1 class="text-2xl p-6 text-black font-bold mb-4">
      My Profile
    </h1>

    <div class="max-w-xl mx-auto">
      <UInput
        v-model="form.full_name"
        placeholder="Full name"
        class="w-full"
      />
      <UInput
        v-model="form.email"
        placeholder="Email"
        class="mt-3 w-full"
      />
      <UInput
        v-model="form.phone"
        placeholder="Phone"
        class="mt-3 w-full"
      />
      <UInput
        v-model="form.address"
        placeholder="Address"
        class="mt-3 w-full"
      />
      <input
        type="file"
        class="mt-3 w-full border-black border-2"
        @change="onFileChange"
      >

      <UButton
        class="mt-4 w-full"
        block
        @click="submit"
      >
        Save
      </UButton>
    </div>
  </div>
</template>
