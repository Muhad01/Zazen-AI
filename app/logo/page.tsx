import { ZazenLogo } from '@/components/zazen-logo'

export default function LogoPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="text-center">
        <ZazenLogo variant="default" className="w-32 h-32 mx-auto mb-8" />
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Zazen</h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 mt-2">Meditation & Mindfulness</p>
      </div>
    </div>
  )
}
