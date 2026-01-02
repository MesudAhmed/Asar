<script lang="ts" setup>
import type { TableColumn } from '@nuxt/ui'
import { useVolunteers } from '@@/queries/dashboard/volunter'
import type { adminRequestsModel } from '~/models/adminRequestsModel'
import type { TeamMembersResponse } from '~/models/teamsResponseModel'
import { UAvatar } from '#components'

const API_BASE_URL = 'http://127.0.0.1:8000/'
const { data, pending, execute } = useVolunteers()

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
    accessorKey: 'image',
    header: 'Image',
    cell: ({ row }) => {
      const relativeImagePath = row.getValue('image') as string
      const fullImageUrl = `${API_BASE_URL}${relativeImagePath}`

      return h(UAvatar, {
        src: fullImageUrl,
        alt: 'Team_image',
        size: 'md',
        class: 'object-cover',
      })
    },
  },
  {
    accessorKey: 'name',
    header: 'Name',
    cell: ({ row }) => `${row.getValue('name')}`,
  },
  {
    accessorKey: 'email',
    header: 'Email',
    cell: ({ row }) => `${row.getValue('email')}`,
  },
  {
    accessorKey: 'phone',
    header: 'Phone',
    cell: ({ row }) => `${row.getValue('phone')}`,
  },
  {
    accessorKey: 'nationality',
    header: 'Nationality',
    cell: ({ row }) => `${row.getValue('nationality')}`,
  },
  {
    accessorKey: 'specialization',
    header: 'Specialization',
    cell: ({ row }) => `${row.getValue('specialization')}`,
  },
   {
    accessorKey: 'total_points',
    header: 'Total Points',
    cell: ({ row }) => `${row.getValue('total_points')}`,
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
          Volunteers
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
