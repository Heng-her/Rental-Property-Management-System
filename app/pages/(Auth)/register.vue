<script setup lang="ts">
definePageMeta({
  layout: 'auth'
})

useHead({
  title: 'Create Account - SmartRent'
})

const form = ref({
  name: '',
  email: '',
  phone: '',
  password: '',
  role: 'property_manager'
})

function handleRegister() {
  navigateTo('/dashboard')
}
</script>

<template>
  <div>
    <div class="mb-6 text-center">
      <h2 class="text-xl font-bold tracking-tight text-slate-900">Create your account</h2>
      <p class="mt-1 text-xs text-slate-500">
        Already have an account?
        <NuxtLink to="/login" class="font-medium text-emerald-600 hover:text-emerald-500">
          Sign in
        </NuxtLink>
      </p>
    </div>

    <form class="space-y-4" @submit.prevent="handleRegister">
      <div>
        <label class="block text-xs font-medium text-slate-700">Full Name</label>
        <div class="mt-1">
          <input
            v-model="form.name"
            type="text"
            required
            placeholder="John Doe"
            class="block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm placeholder-slate-400 shadow-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
          />
        </div>
      </div>

      <div>
        <label class="block text-xs font-medium text-slate-700">Email Address</label>
        <div class="mt-1">
          <input
            v-model="form.email"
            type="email"
            required
            placeholder="you@example.com"
            class="block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm placeholder-slate-400 shadow-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
          />
        </div>
      </div>

      <div>
        <label class="block text-xs font-medium text-slate-700">Phone Number</label>
        <div class="mt-1">
          <input
            v-model="form.phone"
            type="tel"
            required
            placeholder="+855 12 345 678"
            class="block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm placeholder-slate-400 shadow-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
          />
        </div>
      </div>

      <div>
        <label class="block text-xs font-medium text-slate-700">Password</label>
        <div class="mt-1">
          <input
            v-model="form.password"
            type="password"
            required
            placeholder="••••••••"
            class="block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm placeholder-slate-400 shadow-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
          />
        </div>
      </div>

      <div>
        <button
          type="submit"
          class="flex w-full justify-center rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 transition"
        >
          Create Account
        </button>
      </div>
    </form>
  </div>
</template>

