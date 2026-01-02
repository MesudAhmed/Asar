<script lang="ts" setup>
import { h, resolveComponent } from 'vue'
import type { TableColumn } from '@nuxt/ui'
import type { Row } from '@tanstack/vue-table'

import { useAdminRequests, useApproveAdminRequest, useRejectAdminRequest } from '@@/queries/dashboard/adminRequests'
import type { adminRequestsModel } from '~/models/adminRequestsModel'
import { UAvatar, UButton } from '#components'

const openModal = ref(false)
const UDropdownMenu = resolveComponent('UDropdownMenu')
const modalTitle = ref('')
const modalMessage = ref('')
const selectedItem = ref<adminRequestsModel | null>(null)
const modalActionType = ref<'approve' | 'reject' | null>(null)

const openRejectDrawer = ref(false)
const rejectReason = ref('')
const rejectEmail = ref('')
const rejectItem = ref<adminRequestsModel | null>(null)

const toast = useToast()
const API_BASE_URL = 'http://127.0.0.1:8000/'

const { data, pending, execute, refresh } = useAdminRequests()

onServerPrefetch(async () => {
  await execute()
})

onMounted(async () => {
  if (!data.value) await execute()
})

const responseData = computed(() => data.value as unknown)
const allTeams = computed(() => responseData.value?.data ?? [])

function openActionModal(action: 'approve' | 'reject', item: adminRequestsModel) {
  selectedItem.value = item
  modalActionType.value = action
  modalTitle.value = `${action === 'approve' ? 'Approve' : 'Reject'} ${item.full_name}`
  modalMessage.value = `Are you sure you want to ${action} this request?`
  openModal.value = true
}

async function confirmAction() {
  if (!selectedItem.value || !modalActionType.value) return
  const { id } = selectedItem.value
  const action = modalActionType.value
  try {
    if (action === 'approve') {
      const api = useApproveAdminRequest(id)
      await api.execute()
      toast.add({ title: 'Approved successfully', color: 'success' })
    }
    refresh()
  } catch {
    toast.add({ title: 'Error occurred', color: 'error' })
  }
  openModal.value = false
  selectedItem.value = null
  modalActionType.value = null
}

function openRejectBox(item: adminRequestsModel) {
  rejectItem.value = item
  rejectEmail.value = item.email
  rejectReason.value = ''
  openRejectDrawer.value = true
}

async function submitReject() {
  if (!rejectReason.value.trim()) {
    toast.add({ title: 'Reason is required', color: 'error' })

    return
  }

  try {
    const api = useRejectAdminRequest(rejectItem.value!.id, rejectReason.value)
    await api.execute()

    toast.add({ title: 'Rejected successfully', color: 'error' })
    openRejectDrawer.value = false
    refresh()
  } catch {
    toast.add({ title: 'Error occurred', color: 'error' })
  }
}

const columns: TableColumn<adminRequestsModel>[] = [
  {
    accessorKey: 'national_number',
    header: 'National Number',
    cell: ({ row }) => `${row.getValue('national_number')}`,
  },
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
    accessorKey: 'full_name',
    header: 'Full Name',
    cell: ({ row }) => `${row.getValue('full_name')}`,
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
    accessorKey: 'teamName',
    header: 'Team Name',
    cell: ({ row }) => `${row.getValue('teamName')}`,
  },
  {
    accessorKey: 'nationality',
    header: 'Nationality',
    cell: ({ row }) => `${row.getValue('nationality')}`,
  },
  {
    accessorKey: 'birth_date',
    header: 'Birth Date',
    cell: ({ row }) => `${row.getValue('birth_date')}`,
  },
  {
    accessorKey: 'gender',
    header: 'Gender',
    cell: ({ row }) => `${row.getValue('gender')}`,
  },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: ({ row }) => `${row.getValue('status')}`,
  },
  {
    id: 'actions',
    cell: ({ row }) => {
      return h(
        'div',
        { class: 'text-right' },
        h(
          UDropdownMenu,
          {
            items: getRowItems(row),
            content: { align: 'end' },
            ui: {
              container: 'bg-white text-green-600 rounded-lg shadow-md',
              item: 'text-black hover:bg-primary',
              icon: 'text-green-600',
            },
          },
          () =>
            h(UButton, {
              icon: 'i-lucide-ellipsis-vertical',
              variant: 'ghost',
              class: 'ml-auto text-green-600',
            }),
        ),
      )
    },
  },
]

function getRowItems(row: Row<adminRequestsModel>) {
  return [
    {
      label: 'Copy ID',
      onSelect() {
        navigator.clipboard.writeText(String(row.original.id))
        toast.add({ title: 'Team ID copied!', color: 'success' })
      },
    },
    {
      label: 'Approve',
      icon: 'i-lucide-check-circle',
      onSelect() {
        openActionModal('approve', row.original)
      },
    },
    {
      label: 'Reject',
      icon: 'i-lucide-x-circle',
      onSelect() {
        openRejectBox(row.original)
      },
    },
  ]
}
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
          Pending Team Requests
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

    <UModal v-model:open="openModal">
      <template #title>
        <p class="text-black">
          {{ modalTitle }}
        </p>
      </template>
      <template #body>
        <p class="text-black">
          {{ modalMessage }}
        </p>
      </template>
      <template #footer>
        <div class="flex justify-end gap-2">
          <UButton
            variant="ghost"
            @click="openModal = false"
          >
            Cancel
          </UButton>
          <UButton
            color="primary"
            @click="confirmAction"
          >
            Confirm
          </UButton>
        </div>
      </template>
    </UModal>

    <div class="flex justify-end">
      <USlideover
        v-model:open="openRejectDrawer"
        side="right"
        class="max-w-sm bg-white"
      >
        <template #title>
          <h2 class="text-xl font-bold text-red-600">
            Reject Request
          </h2>
        </template>

        <template #body>
          <div class="flex flex-col gap-4">
            <div>
              <p class="text-sm text-gray-700 font-semibold">
                Email
              </p>
              <p class="text-black">
                {{ rejectEmail }}
              </p>
            </div>

            <div>
              <p class="text-sm text-gray-700 font-semibold">
                Reason
              </p>
              <UInput
                v-model="rejectReason"
                type="text"
                placeholder="Enter rejection reason..."
                class="w-full"
              />
            </div>
          </div>
        </template>

        <template #footer>
          <div class="flex justify-end gap-2">
            <UButton
              variant="ghost"
              @click="openRejectDrawer = false"
            >
              Cancel
            </UButton>
            <UButton
              color="error"
              @click="submitReject"
            >
              Reject
            </UButton>
          </div>
        </template>
      </USlideover>
    </div>
  </div>
</template>

<style scoped>
:deep(thead) {
  background-color: #E9983C !important;
  box-shadow: 2px 2px black !important;
}
</style>
