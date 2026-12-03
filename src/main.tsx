import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

const isRenderMode = new URLSearchParams(window.location.search).has('render')

async function boot() {
  const root = createRoot(document.getElementById('root')!)
  if (isRenderMode) {
    const { RenderPage } = await import('./render/RenderPage')
    root.render(<RenderPage />)
  } else {
    const { default: App } = await import('./App')
    root.render(
      <StrictMode>
        <App />
      </StrictMode>
    )
  }
}

void boot()
