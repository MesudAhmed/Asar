<script lang="ts" setup>
import type { TableColumn, TabsItem } from '@nuxt/ui'
import type { CampaignModel, teamCampaignsModel } from '@@/models/campaignsModel'
import { usecompaigns } from '@@/queries/dashboard/compaigns'

const storage = useGlobalStore()
const tabs: TabsItem[] = [
  { label: 'Ongoing Campaigns', slot: 'ongoing' },
  { label: 'Completed Campaigns', slot: 'completed' },
]

const columns: TableColumn<CampaignModel>[] = [
  { accessorKey: 'name', header: 'Name' },
  { accessorKey: 'location', header: 'Location' },
  { accessorKey: 'status', header: 'Status' },
  { accessorKey: 'date', header: 'Date' },
]

const { data, refresh, pending } = usecompaigns(() => storage.id)
onMounted(() => refresh())

const campaigns = computed(() => data.value as teamCampaignsModel | undefined)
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
          Campaigns
        </h1>

        <UTabs
          :items="tabs"
          class="w-full text-black"
          color="primary"
          size="xl"
          variant="pill"
        >
          <template #ongoing>
            <UTable
              v-if="campaigns"
              :data="campaigns.data.ongoing_campaigns"
              :columns="columns"
            />
          </template>

          <template #completed>
            <UTable
              v-if="campaigns"
              :data="campaigns.data.completed_campaigns"
              :columns="columns"
            />
          </template>
        </UTabs>
      </div>
    </div>
  </div>
</template>

<style scoped>
:deep(thead) {
  background-color: #E9983C !important;
  box-shadow: 2px 2px black !important;
}
</style>
