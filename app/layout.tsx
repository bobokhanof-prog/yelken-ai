import '../styles/globals.css'
import React from 'react'

export const metadata = {
  title: 'yelken.ai',
  description: 'Next.js + TypeScript + Tailwind starter',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <script dangerouslySetInnerHTML={{ __html: `
          // Simple IntersectionObserver to reveal elements on scroll
          (function(){
            const obs = new IntersectionObserver((entries)=>{
              entries.forEach(e=>{
                if(e.isIntersecting) e.target.classList.add('show')
              })
            },{threshold:0.12});
            document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));
          })();
        `}} />
      </body>
    </html>
  )
}
