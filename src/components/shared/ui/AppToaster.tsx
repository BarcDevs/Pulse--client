import { Toaster } from '@/components/ui/sonner'

// The app has no dark mode: following the OS would put dark-theme text on light toasts
// An open dialog turns pointer events off for the page; a toast's action
// (like the terms link) must stay clickable above it
export const AppToaster = () => (
    <Toaster
        theme={'light'}
        toastOptions={{ className: 'pointer-events-auto' }}
    />
)
