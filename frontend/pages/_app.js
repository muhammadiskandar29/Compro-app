import "../styles/globals.css";
import Head from "next/head";
import Script from "next/script"; 

function MyApp({ Component, pageProps }) {
  
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "HUGeARNS",
    "url": "https://hugearns.com",
    "logo": "https://hugearns.com/favicon.ico",
    "sameAs": [
      "https://www.facebook.com/hugearns",
      "https://www.tiktok.com/@hugearns",
      "https://www.instagram.com/hugearns"
    ],
    "contactPoint": [
      {
        "@type": "ContactPoint",
        "telephone": "+6281292316996",
        "contactType": "Customer Service"
      }
    ]
  }
  

  return (
    <>
      <Head>
        <meta name="title" content="HUGeARNS - Eco-Friendly Brand for Sustainability" />
        <meta
          name="description"
          content="HUGeARNS Provided by PT Berkat Berlimpah Bersatu, a Brand One-Stop Marketing Solution (Consulting, Sales, Promotion, Branding, Advertising & Distribution)."
        />
        <meta name="keywords" content="Eco-Friendly, Ecofriendly, Branding, Marketing, Consulting, Sales, Promotion, Advertising, Distribution" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://hugearns.com/" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta property="og:title" content="HUGeARNS - Eco-Friendly Brand for Sustainability" />
        {/* Menambahkan Schema.org dalam JSON-LD */}
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
        <title>HUGeARNS - Bigger, Bolder, and Better Impact.</title>
      </Head>

      {/* Google Tag Manager */}
      <Script id="gtm-script" strategy="afterInteractive">
        {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-TMBG4RKV');`}
      </Script>
      {/* End Google Tag Manager */}

      {/* Google Analytics */}
      <Script
        src="https://www.googletagmanager.com/gtag/js?id=G-7DH1X8FT2J"
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-7DH1X8FT2J');
        `}
      </Script>
      {/* End Google Analytics */}

      {/* Flowbite JS */}
    
        <script src="https://cdnjs.cloudflare.com/ajax/libs/flowbite/1.6.5/flowbite.min.js"></script>

        
      {/* End Flowbite JS */}
      
       {/* TikTok Pixel Code CEK INI KALO ERROR!*/}
       <Script id="tiktok-pixel" strategy="afterInteractive">
        {`!function (w, d, t) {
          w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie","holdConsent","revokeConsent","grantConsent"],ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.instance=function(t){for(
          var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e},ttq.load=function(e,n){var r="https://analytics.tiktok.com/i18n/pixel/events.js",o=n&&n.partner;ttq._i=ttq._i||{},ttq._i[e]=[],ttq._i[e]._u=r,ttq._t=ttq._t||{},ttq._t[e]=+new Date,ttq._o=ttq._o||{},ttq._o[e]=n||{};n=document.createElement("script")
          ;n.type="text/javascript",n.async=!0,n.src=r+"?sdkid="+e+"&lib="+t;e=document.getElementsByTagName("script")[0];e.parentNode.insertBefore(n,e)};
          ttq.load('CRVQ9F3C77U230TJND20');
          ttq.page();
        }(window, document, 'ttq');`}
      </Script>
      {/* End TikTok Pixel Code */}

      {/* Meta Pixel Code */}
      <Script id="meta-pixel" strategy="afterInteractive">
        {`!function(f,b,e,v,n,t,s)
          {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};
          if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
          n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t,s)}(window, document,'script',
          'https://connect.facebook.net/en_US/fbevents.js');
          fbq('init', '1608521633074722');
          fbq('track', 'PageView');`}
      </Script>
      <noscript>
        <img height="1" width="1" style={{ display: "none" }} src="https://www.facebook.com/tr?id=1608521633074722&ev=PageView&noscript=1" />
      </noscript>
      {/* End Meta Pixel Code */}

      {/* Google Tag Manager (noscript) */}
      <noscript>
        <iframe
          src="https://www.googletagmanager.com/ns.html?id=GTM-TMBG4RKV"
          height="0"
          width="0"
          style={{ display: "none", visibility: "hidden" }}
        ></iframe>
      </noscript>
      {/* End Google Tag Manager (noscript) */}

      <Component {...pageProps} />
    </>
  );
}

export default MyApp;
