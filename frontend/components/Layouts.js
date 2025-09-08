import Head from "next/head";
import News from "./News";
import Navigations from "./Navigations";
import Footer from "./Footer";
import { useRouter } from "next/router";
import FooterSolid from "./FooterSolid";


export default function Layout(props) {
  const router = useRouter();

  if (router.pathname == "/") {
    return (
      <>
        <Head>
          <title>{props.title}</title>

          
        </Head>
        <News></News>
        <Navigations />
        {props.children}
        <Footer />
      </>
    );
  }
  if (router.pathname == "/about-us") {
    return (
      <>
        <Head>
          <title>HUGeARNS - About Us</title>
          <meta
          name="description"
          content="Delivering Sustainable and Creative Branding Solutions with a Commitment to Environmental Responsibility."
        />

        <meta name="keywords" content="eco-friendly, marketing solution, branding" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://hugearns.com/about-us" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
               

        </Head>
        <Navigations />
        {props.children}
        <FooterSolid />
      </>
    );
  }
  if (router.pathname == "/servis") {
    return (
      <>
        <Head>
          <title>HUGeARNS - Service</title>
          
          <meta
          name="description"
          content="We are One-Stop Marketing Solution, We Tell Brand with Excited Care. We Create Brands and What Can Make It’s Fly Freely, at the End Help to Give Wings to Make the Soul Dream Come True."
        />

        <meta name="keywords" content="eco-friendly, marketing solution, branding" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://hugearns.com/servis" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
       

        </Head>
        <Navigations />
        {props.children}
        <FooterSolid />
      </>
    );
  }
  if (router.pathname == "/work") {
    return (
      <>
        <Head>
          <title>HUGeARNS - Work</title>
          <meta
          name="description"
          content="HUGeARNS Will Present a Partners That We Been or Done. Working on Until Now, the Service Has Established. a Strong Creative, Loyal, and Broad Range of Partner Based."
        />

        <meta name="keywords" content="eco-friendly, marketing solution, branding" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://hugearns.com/work" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
       

        </Head>
        <Navigations />
        {props.children}
        <FooterSolid />
      </>
    );
  }
  if (router.pathname == "/store") {
    return (
      <>
        <Head>
          <title>HUGeARNS - Store</title>
          <meta
          name="description"
          content="Where You Can Create Your Own Personalized Visual Branding Merchandise, From Wooden Material, Bamboo Tumblers, and Many More."
        />

        <meta name="keywords" content="eco-friendly, marketing solution, branding" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://hugearns.com/store" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
       
        </Head>
        <Navigations />
        {props.children}
        <FooterSolid />
      </>
    );
  }
  if (router.pathname == "/contact") {
    return (
      <>
        <Head>
          <title>HUGeARNS - Contact</title>
        </Head>
        <Navigations />
        {props.children}
        <FooterSolid />
      </>
    );
  }
  if (router.pathname == "/contact-us") {
    return (
      <>
        <Head>
          <title>HUGeARNS - Contact Us</title>
          <meta
          name="description"
          content="Let's Start Project with HUGeARNS! Find More About Us & Drop Your Brief!"
        />

        <meta name="keywords" content="eco-friendly, marketing solution, branding" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://hugearns.com/contact-us" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
       
        </Head>
        <Navigations />
        {props.children}
        <FooterSolid />
      </>
    );
  }

  if (router.pathname.includes("/work/")) {
    return (
      <>
        <Head>
          <title>HUGeARNS - Work</title>
        </Head>
        <Navigations />
        {props.children}
        <FooterSolid />
      </>
    );
  }
  if (router.pathname.includes("/store/")) {
    return (
      <>
        <Head>
          <title>HUGeARNS - Store</title>
        </Head>
        <Navigations />
        {props.children}
        <FooterSolid />
      </>
    );
  }
  if (router.pathname == "/login") {
    return (
      <>
        <Head>
          <title>LOGIN</title>
        </Head>
        <Navigations />
        {props.children}
      </>
    );
  }
}
