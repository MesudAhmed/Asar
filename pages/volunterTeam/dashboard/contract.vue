<script lang="ts" setup>
import { h, resolveComponent } from 'vue'
import type { TableColumn } from '@nuxt/ui'
import type { Row } from '@tanstack/vue-table'

import {
  useCreateContract,
  useDeleteContract,
  useGetContracts,
  useUpdateContract,
} from '@@/queries/dashboard/contract'

import type { Contract } from '~/models/contractModel'
import { UButton } from '#components'

const UDropdownMenu = resolveComponent('UDropdownMenu')

const showModal = ref(false)
const isEdit = ref(false)
const currentId = ref<number | null>(null)

const form = reactive({
  company_name: '',
  content: '',
  contract_date: '',
  image: null as File | null,
})

const { data, refresh } = useGetContracts()
onMounted(() => refresh())

const contracts = computed<Contract[]>(() => data.value?.data ?? [])

const openCreate = () => {
  isEdit.value = false
  currentId.value = null
  form.company_name = ''
  form.content = ''
  form.contract_date = ''
  form.image = null
  showModal.value = true
}

const openEdit = (row: Contract) => {
  isEdit.value = true
  currentId.value = row.id
  form.company_name = row.company_name
  form.content = row.content
  form.contract_date = row.contract_date
  form.image = null
  showModal.value = true
}

const submit = async () => {
  const fd = new FormData()
  fd.append('company_name', form.company_name)
  fd.append('content', form.content)
  fd.append('contract_date', form.contract_date)

  if (form.image) fd.append('image', form.image)

  if (isEdit.value && currentId.value) {
    fd.append('_method', 'PUT')
    await useUpdateContract(String(currentId.value), fd)
    await refresh()
  } else {
    await useCreateContract(fd)
    await refresh()
  }
  showModal.value = false
}

const remove = async (id: number) => {
  await useDeleteContract(String(id))
  await refresh()
}

const copyId = (id: number) => {
  navigator.clipboard.writeText(String(id))
}

const onFileChange = (event: Event) => {
  const target = event.target as HTMLInputElement
  if (target.files && target.files.length > 0)
    form.image = target.files[0]
}

function getRowItems(row: Row<Contract>) {
  return [
    {
      label: 'Edit',
      onSelect: () => openEdit(row.original),
    },
    {
      label: 'Copy ID',
      onSelect: () => copyId(row.original.id),
    },
    {
      label: 'Delete',
      onSelect: () => remove(row.original.id),
    },
  ]
}

const columns: TableColumn<Contract>[] = [
  { accessorKey: 'id', header: 'ID' },
  { accessorKey: 'company_name', header: 'Company' },
  { accessorKey: 'content', header: 'Content' },
  { accessorKey: 'contract_date', header: 'Date' },
  {
    id: 'actions',
    header: 'Actions',
    cell: ({ row }) =>
      h(
        'div',
        { class: 'text-right' },
        h(
          UDropdownMenu,
          {
            items: getRowItems(row),
            content: { align: 'end' },
          },
          () =>
            h(UButton, {
              icon: 'i-lucide-ellipsis-vertical',
              variant: 'ghost',
            }),
        ),
      ),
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
        <VolunterTeamSideBar />
      </UDashboardSidebar>

      <div class="flex-1 p-6">
        <div class="flex justify-between mb-4">
          <h1 class="text-2xl font-bold text-primary">
            Campaigns
          </h1>

          <UButton
            color="primary"
            @click="openCreate"
          >
            Add
          </UButton>
        </div>

        <UTable
          :data="contracts"
          :columns="columns"
          class="text-black"
        />
      </div>
    </div>

    <UModal
      v-model:open="showModal"
      class="bg-white text-black"
    >
      <template #body>
        <div class="p-4 space-y-3">
          <p>Company name</p>
          <UInput
            v-model="form.company_name"
            class="w-full"
            placeholder="Company name"
          />
          <p>Content</p>
          <UTextarea
            v-model="form.content"
            placeholder="Content"
            class="border-2 border-black w-full"
          />
          <p>Date</p>
          <UInput
            v-model="form.contract_date"
            class="w-full"
            type="date"
          />
          <p>Image</p>
          <input
            class="w-full"
            type="file"
            @change="onFileChange"
          >

          <UButton
            block
            @click="submit"
          >
            {{ isEdit ? 'Update' : 'Save' }}
          </UButton>
        </div>
      </template>
    </UModal>
  </div>
</template>

<style scoped>
:deep(thead) {
  background-color: #E9983C !important;
  box-shadow: 2px 2px black !important;
}
</style>
