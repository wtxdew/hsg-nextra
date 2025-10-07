import { Footer, Layout, Navbar } from 'nextra-theme-docs'
import { Banner, Head } from 'nextra/components'
import { getPageMap } from 'nextra/page-map'
import 'nextra-theme-docs/style.css'

export const metadata = {
  title: 'HEP Survival Guide',
  description: 'Docs for HEP newcomers'
}

const banner = <Banner storageKey="hsg-banner">HSG docs are under construction 🎉</Banner>
const navbar = <Navbar logo={<b>HEP Survival Guide</b>} />
const footer = <Footer>MIT {new Date().getFullYear()} © HSG.</Footer>

export default async function RootLayout({ children }) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <Head />
      <body>
        <Layout
          banner={banner}
          navbar={navbar}
          pageMap={await getPageMap()}
          docsRepositoryBase="https://github.com/yourname/yourrepo/tree/main"
          footer={footer}
        >
          {children}
        </Layout>
      </body>
    </html>
  )
}
