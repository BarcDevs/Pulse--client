import { Toaster } from '@/components/ui/sonner'

// The app has no dark mode: following the OS would put dark-theme text on light toasts
export const AppToaster = () => <Toaster theme={'light'}/>
