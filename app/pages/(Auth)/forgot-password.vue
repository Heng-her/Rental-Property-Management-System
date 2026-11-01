<script setup lang="ts">
definePageMeta({
  layout: 'auth'
})

useHead({
  title: 'Forgot Password - SmartRent'
})

const email = ref('')
const submitted = ref(false)

function handleSubmit() {
  submitted.value = true
}
</script>

<template>
  <div>
    <div class="mb-6 text-center">
      <h2 class="text-xl font-bold tracking-tight text-slate-900">Reset your password</h2>
      <p class="mt-1 text-xs text-slate-500">
        Enter your email address and we'll send you a password reset link.
      </p>
    </div>

    <div v-if="submitted" class="rounded-lg bg-emerald-50 p-4 text-center border border-emerald-200">
      <p class="text-xs font-medium text-emerald-800">
        If an account exists for {{ email }}, you will receive a reset link shortly.
      </p>
      <NuxtLink to="/login" class="mt-3 inline-block text-xs font-semibold text-emerald-600 hover:text-emerald-500">
        &larr; Back to sign in
      </NuxtLink>
    </div>

    <form v-else class="space-y-4" @submit.prevent="handleSubmit">
      <div>
        <label class="block text-xs font-medium text-slate-700">Email Address</label>
        <div class="mt-1">
          <input
            v-model="email"
            type="email"
            required
            placeholder="you@example.com"
            class="block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm placeholder-slate-400 shadow-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
          />
        </div>
      </div>

      <div>
        <button
          type="submit"
          class="flex w-full justify-center rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 transition"
        >
          Send Reset Link
        </button>
      </div>

      <div class="text-center">
        <NuxtLink to="/login" class="text-xs font-medium text-slate-600 hover:text-slate-900">
          Cancel and return to sign in
        </NuxtLink>
      </div>
    </form>
  </div>
</template>

