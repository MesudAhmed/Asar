<script lang="ts" setup>
import type { NavigationMenuItem } from '@nuxt/ui'

const items: NavigationMenuItem[] = [
  {
    label: 'Dashbaord',
    to: '/volunterTeam/dashboard',
  },
  {
    label: 'Campaigns',
    to: '/volunterTeam/dashboard/compaigns',
  },
  {
    label: 'Finance',
    to: '/volunterTeam/dashboard/finance',
  },
  {
    label: 'Contract',
    to: '/volunterTeam/dashboard/contract',
  },
  {
    label: 'Employee',
    to: '/volunterTeam/dashboard/employees',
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
