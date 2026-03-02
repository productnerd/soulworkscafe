import { createRoot } from 'react-dom/client'
import { setSoundBaseUrl } from '@/hooks/useCafeSound'
import WidgetApp from './WidgetApp'
import widgetCss from './widget.css?inline'

interface InitOptions {
  creator: string
  position?: 'bottom-right' | 'bottom-left'
}

function mount(options: InitOptions) {
  const { creator } = options
  if (!creator) {
    console.error('[SoulWorksCafe] No creator slug provided.')
    return
  }

  // Determine base URL (where the script was loaded from)
  const currentScript = document.currentScript as HTMLScriptElement | null
  const scriptSrc = currentScript?.src ?? ''
  const baseUrl = scriptSrc ? new URL('.', scriptSrc).origin : window.location.origin

  // Configure sound asset paths
  setSoundBaseUrl(baseUrl)

  // Create host element
  const host = document.createElement('div')
  host.id = 'soulworkscafe-widget'
  host.style.cssText = 'all: initial; position: fixed; z-index: 999998;'
  document.body.appendChild(host)

  // Attach shadow DOM
  const shadow = host.attachShadow({ mode: 'open' })

  // Inject styles into shadow root
  const style = document.createElement('style')
  style.textContent = widgetCss
  shadow.appendChild(style)

  // Inject Google Fonts into document head (fonts don't work inside shadow DOM)
  if (!document.querySelector('link[data-soulworks-fonts]')) {
    const fontLink = document.createElement('link')
    fontLink.rel = 'stylesheet'
    fontLink.href = 'https://fonts.googleapis.com/css2?family=Courier+Prime:wght@400;700&family=Fredoka:wght@400;500;600;700&family=Inter:wght@400;500;600&display=swap'
    fontLink.setAttribute('data-soulworks-fonts', '')
    document.head.appendChild(fontLink)
  }

  // Create React mount point inside shadow
  const mountPoint = document.createElement('div')
  shadow.appendChild(mountPoint)

  // Render React app
  const root = createRoot(mountPoint)
  root.render(<WidgetApp creatorSlug={creator} baseUrl={baseUrl} />)
}

// Auto-init from script tag attributes
function autoInit() {
  const currentScript = document.currentScript as HTMLScriptElement | null
  const creator = currentScript?.getAttribute('data-creator')
  if (creator) {
    // Wait for DOM ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => mount({ creator }))
    } else {
      mount({ creator })
    }
  }
}

// Expose global API for manual initialization
const SoulWorksCafe = { init: mount }
;(window as unknown as Record<string, unknown>).SoulWorksCafe = SoulWorksCafe

// Auto-init
autoInit()

export default SoulWorksCafe
