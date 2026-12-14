import '../styles/main.css'

import { initNavbar, revealPage } from './navbar.js'
import { initContactForm, initCopyEmail } from './contact.js'
import {
  footerAnimation,
  bannerGlowAnimation,
  headlineRevealAnimation,
  headingsRevealAnimation,
} from './animations.js'
import { initChat } from './chat.js'
import { switchTheme } from './switch.js'
import { initConsent } from './consent.js'
import { ringlet } from './ringlet.js'

initNavbar()
revealPage()
initContactForm()
initCopyEmail()
footerAnimation()
bannerGlowAnimation()
headlineRevealAnimation()
headingsRevealAnimation()
initChat()
switchTheme()
initConsent()
ringlet()
