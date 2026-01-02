<script setup lang="ts">
  import { useEmployeeLogin } from '@@/queries/auth/employeeLogin'
import type { EmployeeRole } from '~/models/employeeAuthModel'

type LinkItem = { label: string; to: string }
type IconItem = { title: string; desc: string; icon: string }
type Feature = { title: string; desc: string }
type Step = { n: number; title: string; desc: string }

const navLinks: LinkItem[] = [
  { label: 'الرئيسية', to: '#top' },
  { label: 'عن التطبيق', to: '#about' },
  { label: 'الميزات', to: '#features' },
  { label: 'كيف يعمل؟', to: '#how' },
  { label: 'تواصل معنا', to: '#contact' },
]

const quickIcons: IconItem[] = [
  { title: 'إدارة المتطوعين', desc: 'نظم حضور ومشاركة المتطوعين بسهولة', icon: 'mdi:account-group-outline' },
  { title: 'إدارة الفرص', desc: 'أنشئ فرصًا وحدد المتطلبات', icon: 'mdi:briefcase-outline' },
  { title: 'نظام النقاط والشهادات', desc: 'تحفيز بالإنجاز وتوثيق المشاركة', icon: 'mdi:certificate-outline' },
  { title: 'إدارة المستفيدين', desc: 'متابعة الطلبات والتحديثات', icon: 'mdi:account-heart-outline' },
]

const aboutLeft = {
  title: 'المشكلة والحل',
  bullets: [
    'تشتيت البيانات بين منصات متعددة',
    'ضعف التوثيق والتحقق من المشاركة',
    'صعوبة قياس الأثر والمتابعة',
  ],
  note: 'الحل: منصة موحدة لإدارة العمل التطوعي من التسجيل حتى التقارير.',
}

const aboutRight = {
  title: 'الرؤية والرسالة',
  bullets: [
    'رفع جودة التجربة التطوعية',
    'زيادة الشفافية والموثوقية',
    'تمكين الجهات من قياس الأثر',
  ],
  note: 'رسالتنا: ربط المتطوعين بالفرص وتسهيل الإدارة بتقنيات حديثة.',
}

const whyItems: IconItem[] = [
  { title: 'المرونة العالية', desc: 'يعمل على جميع الأجهزة بسهولة', icon: 'mdi:shield-check-outline' },
  { title: 'التصميم الذكي', desc: 'تجربة مستخدم واضحة وسلسة', icon: 'mdi:lightbulb-outline' },
  { title: 'التكامل الشامل', desc: 'سير عمل متكامل من البداية للنهاية', icon: 'mdi:layers-triple-outline' },
]

const volunteerFeatures: Feature[] = [
  { title: 'عرض فرص التطوع', desc: 'تصفح الفرص المتاحة والتفاصيل والمتطلبات.' },
  { title: 'التسجيل السهل', desc: 'سجّل في الفرصة بنقرة وتابع حالة الطلب.' },
  { title: 'طلب الاستفادة', desc: 'إرسال طلبات الاستفادة مع متابعة التحديثات.' },
  { title: 'نظام النقاط والمكافآت', desc: 'تحفيز عبر نقاط وشارات وإنجازات.' },
]

const orgFeatures: Feature[] = [
  { title: 'إدارة العمليات الشاملة', desc: 'إنشاء الفرص، قبول المتطوعين، وتتبع التنفيذ.' },
  { title: 'إدارة المستفيدين', desc: 'متابعة الطلبات والاحتياج والتحديثات.' },
  { title: 'تقارير الأداء', desc: 'لوحات مؤشرات وتقارير قابلة للتصدير.' },
  { title: 'توثيق الحضور والمجهود', desc: 'QR Code لتوثيق الحضور والساعات.' },
]

const steps: Step[] = [
  { n: 1, title: 'اكتشف', desc: 'استعرض الفرص المتاحة حسب اهتمامك.' },
  { n: 2, title: 'انضم', desc: 'سجّل في الفرصة وأكمل البيانات المطلوبة.' },
  { n: 3, title: 'شارك', desc: 'احضر وفعّل التوثيق (QR) وسجّل الساعات.' },
  { n: 4, title: 'وثّق', desc: 'احصل على نقاط/شهادة وتابع أثر مشاركتك.' },
]

const form = reactive({
  name: '',
  email: '',
  subject: '',
  message: '',
})

function scrollTo(hash: string) {
  const el = document.querySelector(hash)
  el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function submit() {
  alert('تم استلام رسالتك).')
  form.name = ''
  form.email = ''
  form.subject = ''
  form.message = ''
}

const accounts = [
  {
    id: 'finance_employee',
    title: 'Financial Employee',
    description: 'Manage budgets, expenses, and financial records',
    route: '/financeEmploye',
  },
  {
    id: 'warehouse_manager',
    title: 'Warehouse Manager',
    description: 'Manage inventory, stock, and warehouse operations',
    route: '/warehouseManager',
  },
] as const

const router = useRouter()
const toast = useToast()
const globalStore = useGlobalStore()

const showAccountModal = ref(false)
const showLoginForm = ref(false)

const selectedRole = ref<EmployeeRole | null>(null)

const loginForm = reactive({
  email: '',
  password: '',
})

const loading = ref(false)

function selectAccount(role: EmployeeRole) {
  selectedRole.value = role
  showLoginForm.value = true
}

async function submitLogin() {
  if (!loginForm.email || !loginForm.password || !selectedRole.value) {
    toast.add({ title: 'Please fill all fields', color: 'error' })

    return
  }

  const fd = new FormData()
  fd.append('email', loginForm.email)
  fd.append('password', loginForm.password)

    loading.value = true

    const api = useEmployeeLogin(fd)
    await api.execute()

    const data = api.data.value

    globalStore.token = data?.token
    globalStore.name = data?.Employee.full_name
    globalStore.email = data?.Employee.email
    globalStore.id = String(data?.Employee.id)
    globalStore.role = selectedRole.value

    toast.add({ title: 'Login successful', color: 'success' })

    showAccountModal.value = false
    showLoginForm.value = false

    const account = accounts.find(a => a.id === selectedRole.value)
    if (account) {
      router.push(account.route)
    }
    loading.value = false
}
</script>

<template>
  <div
    id="top"
    class="min-h-screen bg-gradient-to-b text-xl from-white to-gray-50 rtl-page bg-background"
    dir="rtl"
  >
    <header class="sticky top-0 z-50 border-b border-gray-300 bg-background backdrop-blur">
      <UContainer class="py-3">
        <div class="flex items-center justify-between gap-3">
          <div class="flex items-center gap-2">
            <div class="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-white font-bold">
              ا
            </div>
            <div class="leading-tight">
              <div class="font-semibold text-gray-900">
                أثر التطوعي
              </div>
              <div class="text-xs text-gray-500">
                حيث يلتقي العطاء بالتكنولوجيا
              </div>
            </div>
          </div>

          <nav class="hidden md:flex items-center gap-6 text-sm text-gray-600">
            <button
              v-for="l in navLinks"
              :key="l.to"
              class="hover:text-gray-900"
              @click="scrollTo(l.to)"
            >
              {{ l.label }}
            </button>
          </nav>

          <UButton
            color="secondary"
            variant="soft"
            class="rounded-xl inline-flex"
            @click="() => { showAccountModal = true; }"
          >
            تسجيل الدخول
          </UButton>
        </div>
      </UContainer>
    </header>

    <section class="pt-10 md:pt-14">
      <UContainer>
        <div class="min-h-[90vh] flex items-center justify-center">
          <div class="mx-auto max-w-3xl text-center">
            <div class="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-emerald-700 text-sm">
              <UIcon
                name="mdi:sparkles"
                class="h-4 w-4"
              />
              منصة أثر التطوعي
            </div>

            <h1 class="mt-6 text-3xl md:text-5xl font-bold tracking-tight text-gray-900">
              أثر التطوعي: حيث يلتقي العطاء
              <span class="text-emerald-700"> بالتكنولوجيا</span>
            </h1>

            <p class="mt-4 text-gray-600 leading-relaxed">
              منصة موحدة لإدارة العمل التطوعي وربط المتطوعين بالفرص،
              مع توثيق المشاركة وقياس الأثر عبر نقاط وشهادات وتقارير.
            </p>

            <div class="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
              <UButton
                color="primary"
                size="lg"
                class="rounded-xl"
                @click="scrollTo('#features')"
              >
                ابدأ الآن
              </UButton>

              <UButton
                color="secondary"
                variant="soft"
                size="lg"
                class="rounded-xl"
                @click="scrollTo('#about')"
              >
                اعرف أكثر
              </UButton>
            </div>
          </div>
        </div>

        <div class="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div
            v-for="item in quickIcons"
            :key="item.title"
            class="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm"
          >
            <div class="flex items-center gap-3">
              <div class="h-10 w-10 rounded-xl bg-gray-50 flex items-center justify-center">
                <UIcon
                  :name="item.icon"
                  class="h-6 w-6 text-emerald-700"
                />
              </div>
              <div>
                <div class="font-semibold text-gray-900 text-xl">
                  {{ item.title }}
                </div>
                <div class="text-sm text-gray-500 mt-1">
                  {{ item.desc }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </UContainer>
    </section>

    <section
      id="about"
      class="py-14 md:py-16"
    >
      <UContainer>
        <div class="text-center max-w-2xl mx-auto">
          <h2 class="text-2xl md:text-3xl font-bold text-gray-900">
            عن التطبيق
          </h2>
          <p class="mt-3 text-gray-600">
            نص مختصر يشرح الفكرة والهدف، مع بطاقات للرؤية/الرسالة والمشكلة/الحل.
          </p>
        </div>

        <div class="mt-10 grid md:grid-cols-2 gap-5">
          <UCard class="rounded-2xl">
            <template #header>
              <div class="flex items-center justify-between">
                <div class="font-semibold text-gray-900">
                  {{ aboutLeft.title }}
                </div>
                <UIcon
                  name="mdi:alert-circle-outline"
                  class="h-5 w-5 text-emerald-700"
                />
              </div>
            </template>

            <ul class="space-y-2 text-gray-600 text-xl">
              <li
                v-for="b in aboutLeft.bullets"
                :key="b"
                class="flex items-start gap-2"
              >
                <span class="mt-1 h-2 w-2 rounded-full bg-emerald-600" />
                <span>{{ b }}</span>
              </li>
            </ul>

            <div class="mt-4 rounded-xl bg-emerald-50 p-3 text-xl text-emerald-800">
              {{ aboutLeft.note }}
            </div>
          </UCard>

          <UCard class="rounded-2xl">
            <template #header>
              <div class="flex items-center justify-between">
                <div class="font-semibold text-gray-900">
                  {{ aboutRight.title }}
                </div>
                <UIcon
                  name="mdi:target"
                  class="h-5 w-5 text-emerald-700"
                />
              </div>
            </template>

            <ul class="space-y-2 text-gray-600 text-xl">
              <li
                v-for="b in aboutRight.bullets"
                :key="b"
                class="flex items-start gap-2"
              >
                <span class="mt-1 h-2 w-2 rounded-full bg-emerald-600" />
                <span>{{ b }}</span>
              </li>
            </ul>

            <div class="mt-4 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-800">
              {{ aboutRight.note }}
            </div>
          </UCard>
        </div>

        <div class="mt-10 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <div class="flex items-center justify-between flex-wrap gap-3">
            <div>
              <div class="text-lg font-semibold text-gray-900">
                لماذا أثر
              </div>
              <div class="text-lg text-gray-600 mt-1">
                مزايا مختصرة تركز على القيمة.
              </div>
            </div>
            <UButton
              color="secondary"
              variant="soft"
              class="rounded-xl"
              @click="scrollTo('#contact')"
            >
              اطلب عرضًا
            </UButton>
          </div>

          <div class="mt-6 grid md:grid-cols-3 gap-4">
            <div
              v-for="w in whyItems"
              :key="w.title"
              class="rounded-2xl bg-gray-50 p-4"
            >
              <div class="flex items-center gap-2">
                <UIcon
                  :name="w.icon"
                  class="h-5 w-5 text-emerald-700"
                />
                <div class="font-semibold text-gray-900 text-lg">
                  {{ w.title }}
                </div>
              </div>
              <div class="mt-2 text-sm text-gray-600">
                {{ w.desc }}
              </div>
            </div>
          </div>
        </div>
      </UContainer>
    </section>

    <section
      id="features"
      class="py-14 md:py-16 from-white to-gray-50 rtl-page bg-background my-3"
    >
      <UContainer>
        <div class="text-center max-w-2xl mx-auto">
          <h2 class="text-2xl md:text-3xl font-bold text-gray-900">
            الميزات الرئيسية
          </h2>
          <p class="mt-3 text-gray-600">
            مجموعات من الميزات لكل فئة من المستخدمين.
          </p>
        </div>

        <div class="mt-10 grid lg:grid-cols-2 gap-6">
          <UCard class="rounded-2xl">
            <template #header>
              <div class="flex items-center gap-2">
                <UIcon
                  name="mdi:heart-outline"
                  class="h-5 w-5 text-emerald-700"
                />
                <div class="font-semibold text-gray-900">
                  للمتطوعين
                </div>
              </div>
            </template>

            <div class="grid sm:grid-cols-2 gap-4">
              <div
                v-for="f in volunteerFeatures"
                :key="f.title"
                class="rounded-2xl border border-gray-100 p-4"
              >
                <div class="font-semibold text-gray-900 text-sm">
                  {{ f.title }}
                </div>
                <div class="mt-2 text-sm text-gray-600">
                  {{ f.desc }}
                </div>
              </div>
            </div>
          </UCard>

          <UCard class="rounded-2xl">
            <template #header>
              <div class="flex items-center gap-2">
                <UIcon
                  name="mdi:account-tie-outline"
                  class="h-5 w-5 text-emerald-700"
                />
                <div class="font-semibold text-gray-900">
                  للفِرق والجمعيات الخيرية
                </div>
              </div>
            </template>

            <div class="grid sm:grid-cols-2 gap-4">
              <div
                v-for="f in orgFeatures"
                :key="f.title"
                class="rounded-2xl border border-gray-100 p-4"
              >
                <div class="font-semibold text-gray-900 text-sm">
                  {{ f.title }}
                </div>
                <div class="mt-2 text-sm text-gray-600">
                  {{ f.desc }}
                </div>
              </div>
            </div>
          </UCard>
        </div>
      </UContainer>
    </section>

    <section
      id="how"
      class="py-14 md:py-16 bg-gray-50"
    >
      <UContainer>
        <div class="text-center max-w-2xl mx-auto">
          <h2 class="text-2xl md:text-3xl font-bold text-gray-900">
            كيف يعمل؟
          </h2>
          <p class="mt-3 text-gray-600">
            خطوات بسيطة تسهّل تجربة التطوع من البداية للنهاية.
          </p>
        </div>

        <div class="mt-10 grid md:grid-cols-4 gap-4">
          <div
            v-for="s in steps"
            :key="s.n"
            class="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
          >
            <div class="flex items-center justify-between">
              <div class="h-9 w-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold">
                {{ s.n }}
              </div>
              <UIcon
                name="mdi:chevron-left"
                class="h-5 w-5 text-gray-300 hidden md:block"
              />
            </div>

            <div class="mt-4 font-semibold text-gray-900">
              {{ s.title }}
            </div>
            <div class="mt-2 text-sm text-gray-600">
              {{ s.desc }}
            </div>
          </div>
        </div>
      </UContainer>
    </section>

    <section
      id="contact"
      class="py-14 md:py-16 bg-white"
    >
      <UContainer>
        <div class="text-center max-w-2xl mx-auto">
          <h2 class="text-2xl md:text-3xl font-bold text-gray-900">
            تواصل معنا
          </h2>
          <p class="mt-3 text-gray-600">
            هل لديك استفسار؟ ارسل لنا رسالة وسنرد عليك.
          </p>
        </div>

        <div class="mt-10 grid lg:grid-cols-3 gap-6">
          <div class="lg:col-span-1 space-y-4">
            <div class="rounded-2xl border border-gray-100 bg-gray-50 p-5">
              <div class="flex items-center gap-2">
                <UIcon
                  name="mdi:map-marker-outline"
                  class="h-5 w-5 text-emerald-700"
                />
                <div class="font-semibold text-gray-900">
                  الموقع
                </div>
              </div>
              <div class="mt-2 text-sm text-gray-600">
                المملكة العربية السعودية
              </div>
            </div>

            <div class="rounded-2xl border border-gray-100 bg-gray-50 p-5">
              <div class="flex items-center gap-2">
                <UIcon
                  name="mdi:phone-outline"
                  class="h-5 w-5 text-emerald-700"
                />
                <div class="font-semibold text-gray-900">
                  الهاتف
                </div>
              </div>
              <div class="mt-2 text-sm text-gray-600">
                +966 XX XXX XXXX
              </div>
            </div>

            <div class="rounded-2xl border border-gray-100 bg-gray-50 p-5">
              <div class="flex items-center gap-2">
                <UIcon
                  name="mdi:email-outline"
                  class="h-5 w-5 text-emerald-700"
                />
                <div class="font-semibold text-gray-900">
                  البريد الإلكتروني
                </div>
              </div>
              <div class="mt-2 text-sm text-gray-600">
                info@athar.app
              </div>
            </div>
          </div>

          <UCard class="rounded-2xl lg:col-span-2">
            <template #header>
              <div class="font-semibold text-gray-900">
                أرسل رسالة
              </div>
            </template>

            <form
              class="space-y-4"
              @submit.prevent="submit"
            >
              <div class="grid md:grid-cols-2 gap-4">
                <UInput
                  v-model="form.name"
                  placeholder="الاسم"
                  size="lg"
                />
                <UInput
                  v-model="form.email"
                  placeholder="البريد الإلكتروني"
                  size="lg"
                  type="email"
                />
              </div>
              <UInput
                v-model="form.subject"
                placeholder="عنوان الرسالة"
                size="lg"
              />
              <UTextarea
                v-model="form.message"
                placeholder="اكتب رسالتك هنا..."
                size="lg"
                :rows="6"
              />
              <div class="flex justify-start">
                <UButton
                  color="secondary"
                  size="lg"
                  class="rounded-xl"
                  type="submit"
                >
                  إرسال الرسالة
                </UButton>
              </div>
            </form>
          </UCard>
        </div>
      </UContainer>
    </section>

    <footer class="border-t from-white to-gray-50 rtl-page bg-background text-black">
      <UContainer class="py-10">
        <div class="grid md:grid-cols-3 gap-8">
          <div>
            <div class="flex items-center gap-2">
              <div class="h-9 w-9 rounded-xl bg-emerald-600 text-black flex items-center justify-center font-bold">
                ا
              </div>
              <div class="font-semibold">
                أثر التطوعي
              </div>
            </div>
            <p class="mt-3 text-sm text-black leading-relaxed">
              منصة تجمع المتطوعين والجهات الخيرية في مكان واحد لإدارة الفرص وتوثيق الأثر.
            </p>
          </div>

          <div>
            <div class="font-semibold mb-3">
              روابط سريعة
            </div>
            <div class="space-y-2 text-sm text-black">
              <button
                class="hover:text-white"
                @click="scrollTo('#about')"
              >
                عن التطبيق
              </button><br>
              <button
                class="hover:text-white"
                @click="scrollTo('#features')"
              >
                الميزات
              </button><br>
              <button
                class="hover:text-white"
                @click="scrollTo('#how')"
              >
                كيف يعمل؟
              </button><br>
              <button
                class="hover:text-white"
                @click="scrollTo('#contact')"
              >
                تواصل معنا
              </button>
            </div>
          </div>

          <div>
            <div class="font-semibold mb-3">
              معلومات
            </div>
            <div class="text-sm text-black space-y-2">
              <div>الخصوصية</div>
              <div>الشروط والأحكام</div>
              <div>الدعم</div>
            </div>
          </div>
        </div>

        <div class="mt-8 text-xs text-gray-400">
          © {{ new Date().getFullYear() }} أثر التطوعي — جميع الحقوق محفوظة
        </div>
      </UContainer>
    </footer>

    <UModal
      v-model:open="showAccountModal"
      class="bg-white text-black"
    >
      <template #title>
        <p class="text-xl font-semibold">
          Employee Login
        </p>
      </template>

      <template #body>
        <div class="p-6 space-y-6">
          <!-- اختيار نوع الحساب -->
          <div
            v-if="!showLoginForm"
            class="grid md:grid-cols-2 gap-4"
          >
            <button
              v-for="acc in accounts"
              :key="acc.id"
              class="rounded-2xl border p-4 hover:border-primary transition text-left"
              @click="selectAccount(acc.id)"
            >
              <h3 class="font-semibold text-lg">
                {{ acc.title }}
              </h3>
              <p class="text-sm text-gray-500 mt-1">
                {{ acc.description }}
              </p>
            </button>
          </div>

          <!-- فورم تسجيل الدخول -->
          <div
            v-else
            class="space-y-4"
          >
            <UInput
              v-model="loginForm.email"
              type="email"
              placeholder="Email"
              size="lg"
            />

            <UInput
              v-model="loginForm.password"
              type="password"
              placeholder="Password"
              size="lg"
            />

            <UButton
              block
              color="primary"
              :loading="loading"
              @click="submitLogin"
            >
              Login
            </UButton>

            <UButton
              block
              variant="ghost"
              @click="showLoginForm = false"
            >
              Back
            </UButton>
          </div>
        </div>
      </template>
    </UModal>
  </div>
</template>
