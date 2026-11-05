import { ref } from 'vue'

export interface CopyOptions {
  message?: string
  timeout?: number
  onSuccess?: (message?: string) => void
  onError?: (error: unknown) => void
}

/**
 * Reusable Composable for copying text to clipboard with reactive feedback
 * and graceful fallback for older browsers or non-secure contexts.
 */
export function useCopy(defaultTimeout = 2000) {
  const isCopied = ref(false)
  const copiedText = ref('')
  let timeoutId: ReturnType<typeof setTimeout> | null = null

  async function copy(text: string, options?: CopyOptions | string): Promise<boolean> {
    if (!text) return false

    const opts: CopyOptions = typeof options === 'string' ? { message: options } : options || {}
    const timeout = opts.timeout ?? defaultTimeout

    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text)
      } else if (typeof document !== 'undefined') {
        // Fallback for older browsers or non-secure contexts
        const textArea = document.createElement('textarea')
        textArea.value = text
        textArea.style.position = 'fixed'
        textArea.style.left = '-9999px'
        textArea.style.top = '0'
        textArea.setAttribute('readonly', '')
        document.body.appendChild(textArea)
        textArea.focus()
        textArea.select()
        const successful = document.execCommand('copy')
        document.body.removeChild(textArea)
        if (!successful) throw new Error('execCommand copy failed')
      } else {
        return false
      }

      isCopied.value = true
      copiedText.value = text

      if (timeoutId) clearTimeout(timeoutId)
      timeoutId = setTimeout(() => {
        isCopied.value = false
      }, timeout)

      if (opts.onSuccess) {
        opts.onSuccess(opts.message)
      }

      return true
    } catch (err) {
      if (opts.onError) {
        opts.onError(err)
      }
      return false
    }
  }

  return {
    copy,
    isCopied,
    copiedText
  }
}

/**
 * Quick standalone copy helper function
 */
export async function copyToClipboard(text: string, options?: CopyOptions | string): Promise<boolean> {
  const { copy } = useCopy()
  return copy(text, options)
}

