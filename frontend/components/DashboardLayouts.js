import Head from "next/head";
import Navigations from "./NavigationDashboard";
import Sidebar from "./Sidebar";
import { useRouter } from "next/router";

export default function Layout(props) {
  const router = useRouter();

  if (router.pathname == "/admin") {
    return (
      <>
        <Head>
          <title>{props.title}</title>{" "}
        </Head>

        <Navigations navStatus={true} />
        <Sidebar></Sidebar>

        {props.children}
      </>
    );
  }
  if (router.pathname == "/admin/works") {
    return (
      <>
        <Head>
          <title>{props.title}</title>{" "}
        </Head>

        <Navigations navStatus={true} />
        <Sidebar></Sidebar>

        {props.children}
      </>
    );
  }
  if (router.pathname == "/admin/news") {
    return (
      <>
        <Head>
          <title>{props.title}</title>{" "}
        </Head>

        <Navigations navStatus={true} />
        <Sidebar></Sidebar>

        {props.children}
      </>
    );
  }
  if (router.pathname == "/admin/product") {
    return (
      <>
        <Head>
          <title>{props.title}</title>{" "}
        </Head>

        <Navigations navStatus={true} />
        <Sidebar></Sidebar>

        {props.children}
      </>
    );
  }
  if (router.pathname == "/admin/client") {
    return (
      <>
        <Head>
          <title>{props.title}</title>{" "}
        </Head>

        <Navigations navStatus={true} />
        <Sidebar></Sidebar>

        {props.children}
      </>
    );
  }
  if (router.pathname == "/admin/user") {
    return (
      <>
        <Head>
          <title>{props.title}</title>{" "}
        </Head>

        <Navigations navStatus={true} />
        <Sidebar></Sidebar>

        {props.children}
      </>
    );
  }
}
