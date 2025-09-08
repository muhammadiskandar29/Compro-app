import React, { useState, useEffect } from "react";
import Layout from "../../components/DashboardLayouts";
import { useRouter } from "next/router";

export default function Home() {
  const [token, setToken] = useState(null);
  const { push } = useRouter();
  useEffect(() => {
    // Mengambil token dari local storage saat komponen dimuat
    const storedToken = localStorage.getItem("token");

    // Menyimpan token ke dalam state
    if (storedToken) {
      setToken(storedToken);
    }
    if (!storedToken) {
      push("../login");
    }
  }, []); // Gunakan array kosong agar efek ini hanya dijalankan sekali saat komponen dimuat

  return (
    <Layout title="Dashboard">
      <div className="p-4 sm:ml-64"></div>
    </Layout>
  );
}
