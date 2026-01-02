import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useGlobalStore = defineStore('globalStore', () => {
    const token = ref('')
    const name = ref('')
    const email = ref('')
    const id = ref('')
    const role = ref<string>()

    const logout = () => {
        token.value = ''
        role.value = undefined
        useRouter().push({ path: '/superAdmin/auth' })
    }

    return { role, token, name, email, logout, id }
}, {
    persist: {
        pick: ['token', 'role', 'name', 'email', 'id'],
    },

})
