import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { Services } from "@/components/services"
import { Promotions } from "@/components/promotions"
import { BeforeAfter } from "@/components/before-after"
import { Studio } from "@/components/studio"
import { SiteFooter } from "@/components/site-footer"
import { WhatsappButton } from "@/components/whatsapp-button"

export default function Page() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main>
        <Hero />
        <Services />
        <Promotions />
        <BeforeAfter />
        <Studio />
      </main>
      <SiteFooter />
      <WhatsappButton />
    </div>
  )
}
