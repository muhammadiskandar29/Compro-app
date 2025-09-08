import React from "react";
import Layout from "../components/Layouts";
import Contact from "../components/Contact";

export default function about(params) {
  return (
    <Layout title="About">
      <div className="">
        <Contact />
      </div>
    </Layout>
  );
}
