<script lang="ts" setup>
import { useFinance } from '@@/queries/dashboard/finance'
import type { financeModel } from '~/models/financeModel'

const storage = useGlobalStore()

const { data, refresh } = useFinance(() => storage.id)
const finance = computed(() => data.value as financeModel | undefined)
onMounted(() => refresh())
</script>

<template>
  <div class="flex bg-[#F5F5F5] flex-col h-screen overflow-hidden">
    <DashboardNavBar />
    <div class="flex flex-1 min-h-0 min-w-0">
      <UDashboardSidebar
        resizable
        class="bg-primary overflow-y-auto"
      >
        <VolunterTeamSideBar />
      </UDashboardSidebar>

      <div class="flex-1 p-6">
        <h1 class="text-2xl text-primary font-bold mb-4">
          Finance
        </h1>

        <UCard
          v-if="data"
          class="bg-white text-black"
        >
          <p>Total Finance</p>
          <p class="text-3xl text-primary font-bold">
            {{ finance?.data?.total_finance }}
          </p>
        </UCard>
      </div>
    </div>
  </div>
</template>
