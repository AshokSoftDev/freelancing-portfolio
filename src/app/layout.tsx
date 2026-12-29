import "@fontsource-variable/dm-sans"
import "@fontsource-variable/space-grotesk"
import "@fontsource/ibm-plex-mono/latin-500.css"
import "lenis/dist/lenis.css"
import "@/styles/globals.css"
import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import MotionRoot from "@/components/motion/MotionRoot"

const themeScript="try{if(localStorage.getItem('theme')==='light')document.documentElement.dataset.theme='light'}catch{}"
export default function Layout({children}:{children:React.ReactNode}){
 return <html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html:themeScript}}/></head><body id="top">
 <a href="#main" className="skip">Skip to content</a><Header/><MotionRoot/><main id="main">{children}</main><Footer/></body></html>
}
