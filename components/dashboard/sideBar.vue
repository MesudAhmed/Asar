<script lang="ts" setup>
import type { NavigationMenuItem } from '@nuxt/ui'

const items: NavigationMenuItem[] = [{
  label: 'Dashbaord',
  to: '/superAdmin/dashboard',
}, {
  label: 'Pending Requests',
  to: '/superAdmin/dashboard/adminRequests',
}, {
  label: 'Volunteer Teams',
  to: '/superAdmin/dashboard/volunteerTeams',
},
{
  label: 'Charities',
  to: '/superAdmin/dashboard/charities',
},
{
  label: 'All Volunteerss',
  to: '/superAdmin/dashboard/volunteers',
},
]
</script>

<template>
  <div>
    <UNavigationMenu
      :items="items"
      class="text-white"
      orientation="vertical"
      :ui="{
        link: 'hover:text-white text-lg transition-colors duration-200',
        list: 'space-y-2',
      }"
    >
      <template #item="itemValue">
        <h1
          class="hover:cursor-pointer hover:text-Sequand"
          :class="{ 'text-Sequand': itemValue.item.to===useRoute().fullPath }"
        >
          {{ itemValue.item.label }}
        </h1>
      </template>
    </UNavigationMenu>
  </div>
</template>

<style>
</style>
