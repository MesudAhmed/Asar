<script lang="ts" setup>
import { h, resolveComponent } from 'vue'
import type { TableColumn } from '@nuxt/ui'
import type { Row } from '@tanstack/vue-table'

import {
  useCreateEmployee,
  useDeleteEmployee,
  useGetEmployees,
  useUpdateEmployee,
} from '@@/queries/dashboard/employee'

import type { Employee } from '~/models/employeeModel'
import { UButton } from '#components'

const UDropdownMenu = resolveComponent('UDropdownMenu')

const showModal = ref(false)
const isEdit = ref(false)
const currentId = ref<number | null>(null)

const form = reactive({
  full_name: '',
  email: '',
  password: '',
  national_number: '',
  position: '',
  phone: '',
  address: '',
  date_accession: '',
  specialization_id: '',
  image: null as File | null,
})

const position = ref([
  { label: 'Supervisor', value: 'مشرف' },
  { label: 'Finance Officer', value: 'موظف مالي' },
  { label: 'Warehouse Manager', value: 'مدير مستودع' },
  { label: 'Field Supervisor', value: 'مشرف ميداني' },
])

const { data, refresh } = useGetEmployees()
onMounted(() => refresh())

const employees = computed<Employee[]>(() => data.value?.data ?? [])

const openCreate = () => {
  isEdit.value = false
  currentId.value = null

  Object.assign(form, {
    full_name: '',
    email: '',
    password: '',
    national_number: '',
    position: '',
    phone: '',
    address: '',
    date_accession: '',
    specialization_id: '',
    image: null,
  })

  showModal.value = true
}

const openEdit = (row: Employee) => {
  isEdit.value = true
  currentId.value = row.id

  Object.assign(form, {
    full_name: row.full_name,
    email: row.email,
    password: '',
    national_number: row.national_number,
    position: row.position,
    phone: row.phone,
    address: row.address,
    date_accession: row.date_accession,
    specialization_id: String(row.specialization_id),
    image: null,
  })

  showModal.value = true
}

const submit = async () => {
  const fd = new FormData()

  fd.append('full_name', form.full_name)
  fd.append('email', form.email)
  fd.append('national_number', form.national_number)
  fd.append('position', form.position)
  fd.append('phone', form.phone)
  fd.append('address', form.address)
  fd.append('date_accession', form.date_accession)
  fd.append('specialization_id', form.specialization_id)

  if (form.password)
    fd.append('password', form.password)

  if (form.image)
    fd.append('image', form.image)

  if (isEdit.value && currentId.value) {
    await useUpdateEmployee(String(currentId.value), fd)
  } else {
    await useCreateEmployee(fd)
  }

  await refresh()
  showModal.value = false
}

const remove = async (id: number) => {
  await useDeleteEmployee(String(id))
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

function getRowItems(row: Row<Employee>) {
  return [
    { label: 'Edit', onSelect: () => openEdit(row.original) },
    { label: 'Copy ID', onSelect: () => copyId(row.original.id) },
    { label: 'Delete', onSelect: () => remove(row.original.id) },
  ]
}

const columns: TableColumn<Employee>[] = [
  { accessorKey: 'id', header: 'ID' },
  { accessorKey: 'full_name', header: 'Full Name' },
  { accessorKey: 'email', header: 'Email' },
  { accessorKey: 'position', header: 'Position' },
  { accessorKey: 'phone', header: 'Phone' },
  { accessorKey: 'date_accession', header: 'Date' },
  {
    id: 'actions',
    header: 'Actions',
    cell: ({ row }) =>
      h(
        UDropdownMenu,
        { items: getRowItems(row), content: { align: 'end' } },
        () =>
          h(UButton, {
            icon: 'i-lucide-ellipsis-vertical',
            variant: 'ghost',
          }),
      ),
  },
]
</script>

<template>
  <div class="flex bg-[#F5F5F5] flex-col h-screen overflow-hidden">
    <DashboardNavBar />

    <div class="flex flex-1">
      <UDashboardSidebar class="bg-primary">
        <VolunterTeamSideBar />
      </UDashboardSidebar>

      <div class="flex-1 p-6">
        <div class="flex justify-between mb-2">
          <h1 class="text-2xl font-bold text-primary">
            Employees
          </h1>
          <UButton
            color="primary"
            @click="openCreate"
          >
            Add
          </UButton>
        </div>

        <UTable
          :data="employees"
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
          <p>name</p>
          <UInput
            v-model="form.full_name"
            class="w-full"
            placeholder="name"
          />
          <p>Email</p>
          <UInput
            v-model="form.email"
            class="w-full"
            placeholder="Email"
          />
          <p>password</p>
          <UInput
            v-model="form.password"
            type="password"
            class="w-full"
            placeholder="Password"
          />
          <p>National number</p>
          <UInput
            v-model="form.national_number"
            class="w-full"
            placeholder="National number"
          />
          <p>Position</p>
          <URadioGroup
            v-model="form.position"
            class="w-full"
            orientation="horizontal"
            placeholder="Position"
            :items="position"
          />
          <p>Phone</p>
          <UInput
            v-model="form.phone"
            class="w-full"
            placeholder="Phone"
          />
          <p>Address</p>
          <UInput
            v-model="form.address"
            class="w-full"
            placeholder="Address"
          />
          <p>date</p>
          <UInput
            v-model="form.date_accession"
            class="w-full"
            type="date"
          />
          <p>Specialization ID</p>
          <UInput
            v-model="form.specialization_id"
            class="w-full"
            placeholder="Specialization ID"
          />
          <p>Image</p>

          <input
            type="file"
            class="w-full border-black border-2"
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
