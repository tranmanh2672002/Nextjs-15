import type { ROLE } from '@/configs/constants'
import { COOKIES } from '@/configs/constants'
import { LandingTemplate } from '@/modules/landing/template/LandingTemplate'
import { getTranslations } from 'next-intl/server'
import { cookies } from 'next/headers'

export async function generateMetadata({
  params,
}: { params: { locale: string } }) {
  const { locale } = params
  const t = await getTranslations({ locale, namespace: 'metadata' })
  return {
    title: t('dashboard'),
    description: t('dashboard'),
  }
}

export default async function Home() {
  const cookieStore = await cookies()
  const role = cookieStore.get(COOKIES.ROLE)?.value as unknown as ROLE
  const isAuth = !!cookieStore.get(COOKIES.ACCESS_TOKEN)?.value
  return <LandingTemplate role={role} isAuth={isAuth} />
}
