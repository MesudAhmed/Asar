<script lang="ts" setup>
import type { teamsActionsModel } from '@@/models/teamsActionsModel'
import { useTeamAction } from '@@/queries/dashboard/action'

const route = useRoute()
const router = useRouter()
const query = route.query as { id: string }

const { data, refresh } = useTeamAction(() => query.id)

onMounted(() => refresh())

const teamAction = computed(() => data.value as teamsActionsModel | undefined)
</script>

<template>
  <div class="flex bg-[#F5F5F5] flex-col h-screen overflow-hidden">
    <DashboardNavBar />

    <div class="flex flex-1">
      <UDashboardSidebar class="bg-primary">
        <DashboardSideBar />
      </UDashboardSidebar>

      <div class="flex-1 p-6">
        <h1 class="text-2xl text-primary font-bold mb-6">
          Actions
        </h1>

        <div class="grid grid-cols-1 text-background md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            class="w-72"
            @click="router.push({ path: '/superAdmin/dashboard/finance', query: { id: query.id } })"
          >
            <UCard class="shadow-2xl hover:bg-[#0007660f] cursor-pointer">
              <p class="text-lg text-gray-600 flex items-center gap-3">
                <UButton>
                  <Icon name="i-lucide-dollar-sign" />
                </UButton>
                Finance
              </p>

              <div class="flex justify-between pt-6">
                <p>Total Finance</p>
                <p class="text-primary text-2xl font-bold">
                  {{ teamAction?.data.total_finance }}
                </p>
              </div>
            </UCard>
          </div>

          <div
            class="w-72"
            @click="router.push({ path: '/superAdmin/dashboard/compaigns', query: { id: query.id } })"
          >
            <UCard class="shadow-2xl hover:bg-[#0007660f] cursor-pointer">
              <p class="text-lg text-gray-600 flex items-center gap-3">
                <UButton>
                  <Icon name="i-lucide-hand-coins" />
                </UButton>
                Campaigns
              </p>

              <div class="flex justify-between pt-6">
                <p>Completed</p>
                <p class="text-primary text-2xl font-bold">
                  {{ teamAction?.data.total_campaigns_done }}
                </p>
              </div>
            </UCard>
          </div>

          <div
            class="w-72"
            @click="router.push({ path: '/superAdmin/dashboard/employees', query: { id: query.id } })"
          >
            <UCard class="shadow-2xl hover:bg-[#0007660f] cursor-pointer">
              <p class="text-lg text-gray-600 flex items-center gap-3">
                <UButton>
                  <Icon name="i-lucide-users" />
                </UButton>
                Employees
              </p>

              <div class="flex justify-between pt-6">
                <p>Total</p>
                <p class="text-primary text-2xl font-bold">
                  {{ teamAction?.data.total_employees }}
                </p>
              </div>
            </UCard>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
