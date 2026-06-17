import Header from './Header'
import Footer from './Footer'
import FloatingContact from './FloatingContact'

const Layout = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen pt-16 md:pt-20">
      <Header />
      <main className="flex-1 flex flex-col">
        {children}
      </main>
      <Footer />
      <FloatingContact />
    </div>
  )
}

export default Layout
