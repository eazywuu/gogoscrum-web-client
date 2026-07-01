import { createI18n } from 'vue-i18n'
import enDict from '@/locales/en/dict.json'

import enMessage from '@/locales/en/messages.json'
import enPage from '@/locales/en/pages.json'
import cnDict from '@/locales/zh-cn/dict.json'

import cnMessage from '@/locales/zh-cn/messages.json'
import cnPage from '@/locales/zh-cn/pages.json'
import utils from '@/utils/util.js'

const messages = {
  cn: Object.assign(cnDict, cnMessage, cnPage),
  en: Object.assign(enDict, enMessage, enPage),
}
export const i18n = createI18n({
  legacy: false,
  locale: localStorage.getItem('locale') || utils.getLang(),
  fallbackLocale: 'en',
  globalThis: true,
  messages,
})

export function install(app) {
  app.use(i18n)
}
