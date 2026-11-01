<script setup lang="ts">
definePageMeta({
  layout: 'auth'
})

useHead({
  title: 'Sign In - SmartRent'
})

const form = ref({
  email: '',
  password: '',
  rememberMe: false
})

function handleLogin() {
  // Authentication handler will be connected in Phase 1 auth module
  navigateTo('/dashboard')
}
</script>

<template>
  <div>
    <div class="mb-6 text-center">
      <h2 class="text-xl font-bold tracking-tight text-slate-900">Sign in to your account</h2>
      <p class="mt-1 text-xs text-slate-500">
        Or
        <NuxtLink to="/register" class="font-medium text-emerald-600 hover:text-emerald-500">
          create a new account
        </NuxtLink>
      </p>
    </div>

    <form class="space-y-4" @submit.prevent="handleLogin">
      <div>
        <label class="block text-xs font-medium text-slate-700">Email or Phone</label>
        <div class="mt-1">
          <input
            v-model="form.email"
            type="text"
            required
            placeholder="manager@smartrent.com"
            class="block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm placeholder-slate-400 shadow-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
          />
        </div>
      </div>

      <div>
        <div class="flex items-center justify-between">
          <label class="block text-xs font-medium text-slate-700">Password</label>
          <NuxtLink to="/forgot-password" class="text-xs font-medium text-emerald-600 hover:text-emerald-500">
            Forgot password?
          </NuxtLink>
        </div>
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

      <div class="flex items-center">
        <input
          id="remember-me"
          v-model="form.rememberMe"
          type="checkbox"
          class="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
        />
        <label for="remember-me" class="ml-2 block text-xs text-slate-700">Remember me</label>
      </div>

      <div>
        <button
          type="submit"
          class="flex w-full justify-center rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 transition"
        >
          Sign In
        </button>
      </div>
    </form>
  </div>
</template>
