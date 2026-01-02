<script lang="ts" setup>
import type { TableColumn } from '@nuxt/ui'
import { useCharities } from '@@/queries/dashboard/Charities'
import type { adminRequestsModel } from '~/models/adminRequestsModel'
import type { TeamMembersResponse } from '~/models/teamsResponseModel'

const { data, pending, execute } = useCharities()

onServerPrefetch(async () => {
  await execute()
})

onMounted(async () => {
  if (!data.value) await execute()
})

const responseData = computed(() => data.value as TeamMembersResponse)
const allTeams = computed(() => responseData.value?.data ?? [])

const columns: TableColumn<adminRequestsModel>[] = [
  {
    accessorKey: 'id',
    header: 'ID',
    cell: ({ row }) => `${row.getValue('id')}`,
  },
  {
    accessorKey: 'name',
    header: 'Name',
    cell: ({ row }) => `${row.getValue('name')}`,
  },
  {
    accessorKey: 'phone',
    header: 'Phone',
    cell: ({ row }) => `${row.getValue('phone')}`,
  },
  {
    accessorKey: 'team_name',
    header: 'Team Name',
    cell: ({ row }) => `${row.getValue('team_name')}`,
  },
  {
    accessorKey: 'address',
    header: 'Address',
    cell: ({ row }) => `${row.getValue('address')}`,
  },
]
</script>

<template>
  <div class="flex bg-[#F5F5F5] flex-col h-screen overflow-hidden">
    <DashboardNavBar />

    <div class="flex flex-1 min-h-0 min-w-0">
      <UDashboardSidebar
        resizable
        class="bg-primary overflow-y-auto"
      >
        <DashboardSideBar />
      </UDashboardSidebar>

      <div class="flex-1 p-6 flex flex-col min-h-0 min-w-0">
        <h1 class="text-2xl font-bold text-primary mb-4">
          Charities
        </h1>

        <div
          v-if="pending"
          class="text-center text-primary w-full text-2xl flex-1 flex items-center justify-center"
        >
          Loading...
        </div>

        <div
          v-else-if="allTeams"
          class="rounded-lg shadow-xl pb-5 flex-1 flex flex-col min-h-0 min-w-0"
        >
          <UTable
            :data="allTeams"
            :columns="columns"
            sticky
            class="text-black"
          />
        </div>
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
