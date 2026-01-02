<script setup lang="ts">
import { h, resolveComponent } from 'vue'
import type { TableColumn } from '@nuxt/ui'
import type { Row } from '@tanstack/vue-table'
import {
  useGetFinancials,
  useCreateDonation,
  useDeleteDonation,
  useUpdateDonationStatus,
} from '@@/queries/financeEmployee/financials'
import { UButton } from '#components'

const toast = useToast()
const UDropdownMenu = resolveComponent('UDropdownMenu')

const showModal = ref(false)

const form = reactive({
  name: '',
  phone: '',
  amount: '',
  type: 'cash',
})

const { data, refresh, pending } = useGetFinancials()
onMounted(() => refresh())

const donations = computed(() => data.value?.donations ?? [])

const submit = async () => {
  const fd = new FormData()
  fd.append('name', form.name)
  fd.append('phone', form.phone)
  fd.append('amount', form.amount)
  fd.append('type', form.type)
  fd.append('transfer_number', '')

  await useCreateDonation(fd)
  toast.add({ title: 'Donation added successfully', color: 'success' })
  showModal.value = false
  Object.assign(form, { name: '', phone: '', amount: '', type: '' })
  refresh()
}

const remove = async (id: number) => {
  await useDeleteDonation(id)
  toast.add({ title: 'Donation deleted', color: 'success' })
  refresh()
}

const updateStatus = async (id: number, status: string) => {
  const fd = new FormData()
  fd.append('status', status)
  await useUpdateDonationStatus(id, fd)
  toast.add({ title: `Status updated to ${status}`, color: 'success' })
  refresh()
}

function getRowItems(row: Row<any>) {
  return [
    {
      label: 'Accept',
      icon: 'i-lucide-check-circle',
      class: 'text-green-600 hover:bg-green-50',
      onSelect: () => updateStatus(row.original.id, 'accepted'),
    },
    {
      label: 'Reject',
      icon: 'i-lucide-x-circle',
      class: 'text-yellow-600 hover:bg-yellow-50',
      onSelect: () => updateStatus(row.original.id, 'rejected'),
    },
    {
      label: 'Delete',
      icon: 'i-lucide-trash',
      class: 'text-red-600 hover:bg-red-50',
      onSelect: () => remove(row.original.id),
    },
  ]
}

const columns: TableColumn<any>[] = [
  { accessorKey: 'id', header: 'ID' },
  { accessorKey: 'benefactor_name', header: 'Benefactor' },
  { accessorKey: 'benefactor_phone', header: 'Phone' },
  { accessorKey: 'amount', header: 'Amount' },
  { accessorKey: 'type', header: 'Type' },
  { accessorKey: 'payment_date', header: 'Date' },
  {
    id: 'actions',
    header: 'Actions',
    cell: ({ row }) =>
      h(
        'div',
        { class: 'text-left' },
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

const type = ref([
  { label: 'Cash', value: 'كاش' },
  { label: 'Money Transfer', value: 'حوالة' },
])
</script>

<template>
  <div class="min-h-screen bg-white flex flex-col">
    <FinanceEmployeNavBar />

    <div class="flex justify-between p-6 items-center">
      <h1 class="text-2xl font-bold text-primary">
        Financial Donations
      </h1>
      <UButton
        color="primary"
        @click="showModal = true"
      >
        Add Donation
      </UButton>
    </div>

    <div
      v-if="pending"
      class="flex-1 flex items-center justify-center text-xl text-primary"
    >
      Loading...
    </div>

    <div
      v-else
      class="bg-white p-6 rounded-xl shadow-lg flex-1 overflow-hidden"
    >
      <UTable
        :data="donations"
        :columns="columns"
        class="text-black"
        sticky
      />
    </div>

    <UModal v-model:open="showModal" class="bg-white tetx-black">
      <template #title>
        <p class="text-lg text-black font-semibold">
          Add Donation
        </p>
      </template>

      <template #body>
        <div class="p-4 space-y-3">
          <UInput
            v-model="form.name"
            placeholder="Benefactor name"
          />
          <UInput
            v-model="form.phone"
            placeholder="Phone"
          />
          <UInput
            v-model="form.amount"
            placeholder="Amount"
          />
          <URadioGroup
            v-model="form.type"
            class="cursor-pointer text-black"
            orientation="horizontal"
            required
            color="primary"
            legend="Gender"
            name="gender"
            :items="type"
          />
          <UButton
            block
            color="primary"
            @click="submit"
          >
            Save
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
