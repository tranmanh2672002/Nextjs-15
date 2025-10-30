import LoginTemplate from '@/modules/auth/login/template/LoginTemplate'
import { getTranslations } from 'next-intl/server'

export async function generateMetadata({
  params,
}: { params: { locale: string } }) {
  const { locale } = params
  const t = await getTranslations({ locale, namespace: 'metadata' })

  return {
    title: t('login'),
    description: t('login'),
  }
}

export default function LoginPage() {
  return <LoginTemplate />
}
