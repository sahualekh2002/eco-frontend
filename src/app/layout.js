import "../app/globals.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

import Script from "next/script";

import Navbar from "@/components/Navbar";


export const metadata = {
  title: "MyStore",
  description: "Ecommerce Store",
};


export default function RootLayout({ children }) {

  return (

    <html lang="en">

      <body>


        <Navbar />


        {children}



        <Script
          id="meta-pixel"
          strategy="afterInteractive"
        >

          {`

!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');

fbq('init', '2591207618002316');

fbq('track', 'PageView');

`}

        </Script>


        <noscript>

          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=2591207618002316&ev=PageView&noscript=1"
          />

        </noscript>



      </body>

    </html>

  )

}