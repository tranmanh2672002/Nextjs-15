'use client'
import { Button } from '@/components/ui'
import type { ROLE } from '@/configs/constants'
import { removeLoginCookie } from '@/hooks/cookies'
import { MultiLanguage } from '@/modules/layout/MultiLanguage'
import { routes } from '@/routes'
import { useTranslations } from 'next-intl'
import { useRouter } from 'next/navigation'
import { Demo } from '../components/Demo'

export const LandingTemplate = ({
  isAuth,
}: {
  role: ROLE
  isAuth: boolean
}) => {
  const t = useTranslations()
  const router = useRouter()

  const handleLogout = () => {
    removeLoginCookie()
    router.push(routes.home.path)
  }

  const handleLogin = () => {
    router.push(routes.login.path)
  }

  return (
    <div className="gap10 flex flex-col">
      <div className="flex w-10 items-center justify-between gap-10">
        <MultiLanguage />
        {isAuth ? (
          <div className="flex items-center gap-2">
            <Button onClick={handleLogout}>{t('navigate.logout')}</Button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <Button onClick={handleLogin}>{t('header.login')}</Button>
          </div>
        )}
      </div>
      <Demo />
    </div>
  )
}
