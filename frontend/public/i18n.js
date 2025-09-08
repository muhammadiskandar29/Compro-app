import i18n from "i18next";

import LanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next } from "react-i18next";

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    debug: true,
    lng: "en",
    resources: {
      en: {
        translation: {
          index1: "FOR BIGGER, BOLDER, AND BETTER IMPACT.",
          index2: "Providing ongoing support and guidance to ensure brand evolution and growth, offering personal and corporate branding within commit to give sustainable and eco-friendly products.",
          index3: "View Our Works",
          index4: "Trusted By",
          index5: "Our Works",
          aboutus1: "Delivering Sustainable and Creative Branding Solutions with a Commitment to Environmental Responsibility.",
          aboutuscard1: "At ",
          aboutuscard2:  " we are driven by our commitment to sustainability and environmental responsibility. We understand the significance of making conscious choices and offering eco-friendly alternatives to our partners.",
          aboutuscard3:"By prioritizing sustainability in our product offerings, we aim to make a positive impact on the environment and inspire others to do the same.",
          aboutuscard4:"Join us on our journey towards a greener future, where quality, creativity, and environmental responsibility go hand in hand, Together.",
          aboutuscard5:"PT. Berkat Berlimpah Bersatu or BBB is one-stop marketing solution (Consulting, Product Provision, Sales, Promotion, Branding Advertising and Distribution) which can be a trusted partner of blessing for all parties by providing services and products that are sustainable (Natural, Renewable, Harmless and non-Toxic Material).",
          aboutuscard6: "We take pride in being a trusted one-stop marketing solution service.",
          aboutuscard7: "High quality standard to work with. In the end, it's just better to have team that will not only deliver but that you'll cheerfuly working with as well make dream comes true.",
          aboutuscard8: "Being commited with dedication is in our DNA. We brave to do what other will not and embrace everything to create impactful work and be in with ownership mindset.",
          aboutuscard9: "We think beyond creative. May not be the terms of the size of our HUGeARNS ambition team, but in our BIG IDEAS thinking and creativity to provide partner's want's & needs.",
          aboutuscard10a: " is provided by PT Berkah Berlimpah Bersatu since 2012, we grow organically with",
          aboutuscard10b: " as our big ideas. We provide a wide range of personal and corporate brandings for all purpose with fit quality, competitive price and excellent creative service.",
          aboutuscard11a: "At ",
          aboutuscard11b: " we commit to deliver sustainable and eco-friendly products to our partners as trusted one-stop marketing solution service with professional and expert staff.",
          aboutuscard12: "We believe that consumer choices can drive significant change, and we are dedicated to providing options that prioritize environmental responsibility.",
          contact1: "Let’s discuss on",
          contact2: "something",
          contact3: "cool",
          contact4: "together",
          contact5: "Name",
          contact6: "Email Address",
          contact7: "Company Name",
          contact8: "Tell us about what are you looking for",
          footer1: "HUGeARNS is provided by PT. Berkat Berlimpah Bersatu",
          footer2: "Copyright © 2025 All rights reserved.",
          footer3: "Location",
          footer4: "Warehouse",
          footer5: "Workshop",
          servis1: "OUR Services",
          servis2: "We are One-Stop Marketing Solution, We Tell Brand with Excited Care. We Create Brands and What Can Make It’s Fly Freely, at the End Help to Give Wings to Make the Soul Dream Come True." ,
          servis5: "LEARN MORE",
          servis6: "branding & advertising",
          servis7:
            "Unleash Your Brand's Potential with Our Cutting-Edge Advertising Solutions",
          servis8: "Research & insights",
          servis9:
            "For a handmade product company involve studying market trends and customer preferences to create unique and appealing products.",
          servis10: "Visual Branding",
          servis11:
            "Visual branding for a product company involves crafting a unique and cohesive visual identity through logos, color schemes, and imagery to convey the company's artisanal values and create a memorable and recognizable brand image.",
          servis12: "care mapping",
          servis13:
            "We sure for product mapping is the practice of matching your products to your competitors products in order to make accurate, apples-to-apples price comparisons.",
          servis14: "storytelling",
          servis15:
            "Storytelling, at our company, is a captivating    art form that we offer to transport audiences to imaginative worlds through expertly crafted narratives, enhancing their entertainment and engagement.",
          servis16: "campaign & promotion",
          servis17: "Strategy",
          servis18:
            "Strategy, in our marketing company, is the carefully devised roadmap that guides our efforts to achieve business objectives, outlining the most effective methods for reaching and engaging target audiences and driving success.",
          servis19: "Creative ideas",
          servis20:
            "At our creative ideas company, we specialize in generating innovative and inspiring concepts that spark imagination and drive solutions, offering a wide range of creative services to bring these ideas to life.",
          servis21: "Art direction",
          servis22:
            "Art direction, at our company, is the visionary guidance we offer to shape and enhance visual and creative elements, ensuring a cohesive and impactful artistic vision for various projects and campaigns.",
          servis23: "Media",
          servis24:
            "Media, in our company's offerings, includes a comprehensive suite of tools and services to effectively distribute and promote content, reaching target audiences through various channels, enhancing brand visibility and engagement.",
          servis25:
            "Innovative Sales and Distribution Strategies for Market Dominance",
          servis26: "sales & distribution",
          servis27:
            "Boost Revenue and Expand Market Reach with Our Sales and Distribution Services",
          servis28: "Market analysis and strategies",
          servis29:
            "Our company specializes in providing market analysis and strategies, offering valuable insights and tailored plans to help businesses navigate their industries, make informed decisions, and achieve success in an ever-evolving marketplace.",
          servis30: "Marketing and sales",
          servis31:
            "Strategic Brand Intelligence: Research & Insights Unveiling Market Trends, Consumer Behavior Patterns, and Competitor Benchmarking.",
          servis32: "Merchandise and Visual Display",
          servis33:
            "Our company excels in offering comprehensive marketing and sales solutions, leveraging data-driven strategies and creative techniques to drive brand visibility, engage customers, and boost revenue growth.",
          servis34: "Supply chain optimization",
          servis35:
            "At our company, we excel in supply chain optimization, offering tailored strategies and logistics solutions to streamline operations, reduce costs, and enhance efficiency in the journey from production to delivery.",
          servis36: "Distribution and logistics",
          servis37:
            "We are a company specializing in distribution and logistics, ensuring efficient and timely delivery of products, optimizing supply chains, and providing seamless solutions to enhance our clients' operations and customer satisfaction.",
          servis38: "After-sales services",
          servis39:
            "Our company takes pride in offering exceptional after-sales services, ensuring customer satisfaction by providing support, maintenance, and solutions that extend beyond the purchase, adding value to our products and fostering long-term relationships.",
          servis40: "content production",
          servis41: "Copywriting",
          servis42:
            "At our copywriting company, we specialize in crafting compelling and persuasive written content that captivates audiences, effectively communicates brand messages, and drives engagement for a variety of businesses and marketing initiatives.",
          servis43: "Social media",
          servis44:
            "In our company, we offer social media organizer services that help businesses efficiently manage and optimize their online presence across various platforms, enhancing engagement, reach, and brand visibility in the digital landscape.",
          servis45:
            "Our company specializes in delivering high-quality photo and video services, capturing and creating stunning visual content that tells compelling stories and effectively promotes brands, products, and events.",
          servis46: "WEB DESIGN",
          servis47:
            "At our web design company, we focus on creating visually appealing and user-friendly websites that are tailored to our clients' needs, enhancing their online presence and user experience to drive success in the digital realm.",
          servis48:
            "Elevate Your Brand's Presence with Expert Content Production Services",

            servis49: "ABOUT US",
            servis50: "OUR PROFILE",
            servis51: "HOLDING COMPANY",
            servis52: "SUSTAINABLE SOLUTIONS FOR GREENER FUTURE",
            servis53: "OUR COMMITMENT",
            servis54: "OUR DNA",
            
          
          work1: "OUR WORK",
          work2: "HUGeARNS Will Present a Partners That We Been or Done. Working on Until Now, the Service Has Established. a Strong Creative, Loyal, and Broad Range of Partner Based.",
          work13: "",
          work14: ".",
          work3: "LEARN MORE",
          work4: "Featured Project",
          work5: "Date",
          work6: "Client",
          work7: "Location",
          work8: "Category",
          work9: "The Brief",
          work10: "What We Did",
          work11: "View Other Work",
          shop1: "STORE",
          shop2: "Where You Can Create Your Own Personalized Visual Branding Merchandise, From Wooden Material, Bamboo Tumblers, and Many More.",
          shop3: " ",
          shop4: "",
          shop5: "LEARN MORE",
          shop6: "Official Store",
          shop7: "RECOMENDED PRODUCT",
          shop8: "OUR TOP CATEGORIES",
          shop9: "Add To Cart",
          shop10: "Categories",
          shop11: "Condition",
          shop12: "Weight",
          shop13: "Product Description",
          shop14: "RECOMENDED PRODUCT",
          shop15: "PICK YOUR BRANDING ITEM",
          shop16: "Size",
          shop17: "Tag",
          shop18: "Ship Coverage",
          shop19: "Price",
          shop20: "View Detail",
          shop21: "View Another Product",
          kontak1: "Contact us",
          kontak2: "Let's Start Project with HUGeARNS!",
          kontak3: "Find More About Us & Drop Your Brief!",
          kontak3b: "",
          kontak4: "LEARN MORE",
          kontak5: "OUR CLIENT",
        },
      },
      in: {
        translation: {
          index1:
            "UNTUK DAMPAK YANG LEBIH BESAR, LEBIH BERANI, DAN LEBIH BAIK.",
          index2: "Memberikan dukungan & panduan berkelanjutan untuk memastikan evolusi, pertumbuhan merek pribadi dan perusahaan dengan komitmen berkelanjutan.",
          index3: "Lihat Karya Kami",
          index4: "Dipercaya Oleh",
          index5: "Karya Kami",
          aboutus1: "Menyajikan Solusi Branding yang Berkelanjutan dan Kreatif dengan Komitmen terhadap Tanggung Jawab Lingkungan.",
          aboutus2: "Dengan Komitmen Terhadap Tanggung Jawab Lingkungan",// ga dipake
          aboutuscard1: "Di ",
          aboutuscard2: " kami didorong oleh komitmen kami terhadap keberlanjutan dan tanggung jawab lingkungan. Kami memahami pentingnya membuat pilihan yang bijak dan menawarkan alternatif ramah lingkungan kepada mitra kami.", 
          aboutuscard3:"Dengan memprioritaskan keberlanjutan dalam penawaran produk kami, kami bertujuan untuk memberikan dampak positif pada lingkungan dan menginspirasi orang lain untuk melakukan hal yang sama.",
          aboutuscard4:"Bergabunglah dengan kami dalam perjalanan menuju masa depan yang lebih hijau, di mana kualitas, kreativitas, dan tanggung jawab lingkungan berjalan beriringan. Bersama-sama.",
          aboutuscard5:"PT. Berkat Berlimpah Bersatu atau BBB adalah solusi pemasaran satu atap (Konsultasi, Penyediaan Produk, Penjualan, Promosi, Branding, Iklan, dan Distribusi) yang dapat menjadi mitra tepercaya bagi semua pihak dengan menyediakan layanan dan produk yang berkelanjutan (Bahan Alami, Dapat Diperbarui, Tidak Berbahaya, dan Non-Toksik).",
          aboutuscard6: "Kami bangga menjadi layanan solusi pemasaran terpadu yang tepercaya.",
          aboutuscard7: "Standar kualitas tinggi untuk bekerja. Pada akhirnya, lebih baik memiliki tim yang tidak hanya akan memberikan hasil, tetapi juga tim yang akan dengan senang hati bekerja bersama Anda untuk mewujudkan impian.",
          aboutuscard8: "Berkomitmen dengan dedikasi adalah bagian dari DNA kami. Kami berani melakukan apa yang tidak dilakukan orang lain dan merangkul segala hal untuk menciptakan karya yang berdampak serta memilikinya dengan sikap pemilik.",
          aboutuscard9: "Kami berpikir lebih dari sekedar kreatif. Mungkin bukan ukuran tim ambisi HUGeARNS kami yang besar, tetapi dalam pemikiran dan kreativitas Ide Besar kami untuk memenuhi keinginan & kebutuhan mitra.",
          aboutuscard10a: " disediakan oleh PT Berkah Berlimpah Bersatu sejak tahun 2012, kami tumbuh secara organik dengan ",
          aboutuscard10b:  " sebagai ide-ide besar kami. Kami menyediakan berbagai macam branding personal dan perusahaan untuk semua tujuan dengan kualitas yang pas, harga yang kompetitif, dan layanan kreatif yang sangat baik.",
          aboutuscard11a: "Di ",
          aboutuscard11b: " kami berkomitmen untuk menyediakan produk yang berkelanjutan dan ramah lingkungan kepada mitra kami sebagai layanan solusi pemasaran satu atap yang tepercaya dengan staf yang profesional dan ahli.",
          aboutuscard12: "Kami percaya bahwa pilihan konsumen dapat mendorong perubahan yang signifikan, dan kami berdedikasi untuk menyediakan opsi yang memprioritaskan tanggung jawab lingkungan.",

          contact1: "Mari berdiskusi ",
          contact2: "sesuatu yang",
          contact3: "menarik",
          contact4: "bersama",
          contact5: "Nama",
          contact6: "Alamat Email",
          contact7: "Nama Perusahaan",
          contact8: "Beritahu kami tentang apa yang anda butuhkan",
          footer1: "HUGeARNS disediakan oleh PT. Berkat Berlimpah Bersatu",
          footer2: "Hak Cipta ©2025 Semua hak dilindungi undang-undang.",
          footer3: "Lokasi",
          footer4: "Gudang",
          footer5: "Lokakarya",
          servis1: "LAYANAN KAMI",
          servis2: "Kami Adalah Solusi Pemasaran Terpadu, Kami Menceritakan Citra Dengan Perhatian Penuh Semangat. Kami Menciptakan Branding dan Apa yang Dapat Membuatnya Terbang Bebas, Pada Akhirnya Membantu Memberikan Sayap Untuk Mewujudkan Mimpi.",
          servis5: "Lebih Lanjut",
          servis6: "Citra & Periklanan",
          servis7:
            "Keluarkan Potensi Citra Anda dengan Solusi Periklanan Mutakhir Kami",
          servis8: "Riset & Wawasan",
          servis9:
            "Untuk perusahaan produk buatan tangan, melibatkan studi tren pasar dan preferensi pelanggan untuk menciptakan produk yang unik dan menarik.",
          servis10: "Citra Brand Visual",
          servis11:
            "Pencitraan Brand visual untuk perusahaan produk melibatkan pembuatan identitas visual yang unik dan kohesif melalui logo, skema warna, dan citra untuk menyampaikan nilai-nilai artisanal perusahaan dan menciptakan citra Brand yang mudah diingat dan dikenali.",
          servis12: "pemetaan perhatian",
          servis13:
            "Kami yakin bahwa pemetaan produk adalah praktik mencocokkan produk Anda dengan produk pesaing Anda untuk membuat perbandingan harga yang akurat dan sebanding.",
          servis14: "Bercerita",
          servis15:
            "Bercerita, di perusahaan kami, adalah bentuk seni menawan yang kami tawarkan untuk membawa penonton ke dunia imajinatif melalui narasi yang dibuat secara ahli, sehingga meningkatkan hiburan dan keterlibatan Branda.",
          servis16: "KAMPANYE & PROMOSI",
          servis17: "Strategi",
          servis18:
            "Strategi, di perusahaan pemasaran kami, adalah peta jalan yang dirancang dengan cermat yang memandu upaya kami mencapai tujuan bisnis, menguraikan metode paling efektif untuk menjangkau dan melibatkan audiens target serta mendorong kesuksesan.",
          servis19: "IDE KREATIF",
          servis20:
            "Di perusahaan ide kreatif kami, kami mengkhususkan diri dalam menghasilkan konsep inovatif dan inspiratif yang memicu imajinasi dan mendorong solusi, menawarkan berbagai layanan kreatif untuk mewujudkan ide-ide tersebut.",
          servis21: "ARAHAN SENI",
          servis22:
            "Arahan seni, di perusahaan kami, adalah panduan visioner yang kami tawarkan untuk membentuk dan meningkatkan elemen visual dan kreatif, memastikan visi artistik yang kohesif dan berdampak untuk berbagai proyek dan kampanye.",
          servis23: "Media",
          servis24:
            "Media, dalam penawaran perusahaan kami, mencakup serangkaian alat dan layanan komprehensif untuk mendistribusikan dan mempromosikan konten secara efektif, menjangkau khalayak sasaran melalui berbagai saluran, meningkatkan visibilitas dan keterlibatan Brand.",
          servis25:
            "Strategi Penjualan dan Distribusi yang Inovatif untuk Dominasi Pasar",
          servis26: "PENJUALAN & DISTRIBUSI",
          servis27:
            "Tingkatkan Pendapatan dan Perluas Jangkauan Pasar dengan Layanan Penjualan dan Distribusi Kami",
          servis28: "ANALISIS DAN STRATEGI PASAR",
          servis29:
            "Perusahaan kami berspesialisasi dalam menyediakan analisis dan strategi pasar, menawarkan wawasan berharga dan rencana yang disesuaikan untuk membantu bisnis menavigasi industri Branda, membuat keputusan yang tepat, dan mencapai kesuksesan di pasar yang terus berkembang.",
          servis30: "PEMASARAN DAN PENJUALAN",
          servis31:
            "Kecerdasan Brand Strategis: Riset & Wawasan Mengungkap Tren Pasar, Pola Perilaku Konsumen, dan Tolok Ukur Pesaing",
          servis32: "BARANG DAN TAMPILAN VISUAL",
          servis33:
            "Perusahaan kami unggul dalam menawarkan solusi pemasaran dan penjualan yang komprehensif, memanfaatkan strategi berbasis data dan teknik kreatif untuk mendorong visibilitas Brand, melibatkan pelanggan, dan meningkatkan pertumbuhan pendapatan.",
          servis34: "OPTIMALISASI RANTAI PASOK",
          servis35:
            "Di perusahaan kami, kami unggul dalam optimalisasi rantai pasok, menawarkan strategi dan solusi logistik yang disesuaikan untuk menyederhanakan operasi, mengurangi biaya, dan meningkatkan efisiensi dalam perjalanan dari produksi hingga pengiriman.",
          servis36: "DISTRIBUSI DAN LOGISTIK",
          servis37:
            "Kami adalah perusahaan yang mengkhususkan diri dalam distribusi dan logistik, memastikan pengiriman produk yang efisien dan tepat waktu, mengoptimalkan rantai pasokan, dan memberikan solusi yang lancar untuk meningkatkan operasi klien kami dan kepuasan pelanggan.",
          servis38: "LAYANAN SETELAH PENJUALAN",
          servis39:
            "Perusahaan kami bangga menawarkan layanan purna jual yang luar biasa, memastikan kepuasan pelanggan dengan memberikan dukungan, pemeliharaan, dan solusi yang melampaui pembelian, menambah nilai pada produk kami dan membina hubungan jangka panjang.",
          servis40: "PRODUKSI KONTEN",
          servis41: "COPYWRITING",
          servis42:
            "Di perusahaan copywriting kami, kami berspesialisasi dalam membuat konten tertulis yang menarik dan persuasif yang memikat audiens, mengkomunikasikan pesan Brand secara efektif, dan mendorong keterlibatan untuk berbagai bisnis dan inisiatif pemasaran.",
          servis43: "MEDIA SOSIAL",
          servis44:
            "Di perusahaan kami, kami menawarkan layanan penyelenggara media sosial yang membantu bisnis mengelola dan mengoptimalkan kehadiran online Branda secara efisien di berbagai platform, meningkatkan keterlibatan, jangkauan, dan visibilitas Brand di lanskap digital.",
          servis45:
            "Perusahaan kami berspesialisasi dalam memberikan layanan foto dan video berkualitas tinggi, menangkap dan membuat konten visual menakjubkan yang menceritakan kisah menarik dan secara efektif mempromosikan Brand, produk, dan acara.",
          servis46: "DESAIN WEB",
          servis47:
            "Di perusahaan desain web kami, kami fokus pada pembuatan situs web yang menarik secara visual dan ramah pengguna yang disesuaikan dengan kebutuhan klien kami, meningkatkan kehadiran online dan pengalaman pengguna Branda untuk mendorong kesuksesan .",
          servis48:
            "Tingkatkan Kehadiran Brand Anda dengan Layanan Produksi Konten Ahli",
            servis49: "TENTANG KAMI",
servis50: "PROFIL KAMI",
servis51: "PERUSAHAAN INDUK",
servis52: "SOLUSI BERKELANJUTAN UNTUK MASA DEPAN YANG LEBIH HIJAU",
servis53: "KOMITMEN KAMI",
servis54: "DNA KAMI",
          work1: "KARYA KAMI",
          work2: "HUGeARNS Mempersembahkan Mitra-mitra yang Telah Kami Kerjakan Hingga Saat Ini, Layanan Ini Telah Membentuk Kemitraan yang Kuat, Kreatif, Setia, dan Beragam.",
          work13: "",
          work14: "",
          work3: "Lebih Lanjut",
          work4: "PROYEK UNGGULAN",
          work5: "Tanggal",
          work6: "Client",
          work7: "Lokasi",
          work8: "Kategori",
          work9: "Brief",
          work10: "Apa Yang Kita Lakukan",
          work11: "Lihat pekerjaan lain",
          shop1: "TOKO",
          shop2: "Dimana Kamu Dapat Mempersonalisasikan Merchandisemu Dendiri Dari Bahan Kayu, Bambu, dan Masih Banyak Lagi.",
          shop3: "",
          shop4: "",
          shop5: "Lebih Lanjut",
          shop6: "Official Store",
          shop7: "PRODUK REKOMENDASI",
          shop8: "TOP KATEGORI KAMI",
          shop9: "Tambahkan ke keranjang",
          shop10: "Kategori",
          shop11: "Kondisi",
          shop12: "Bobot",
          shop13: "Deskripsi Produk",
          shop14: "PRODUK REKOMENDASI",
          shop15: "PILIH BARANG ANDA",
          shop16: "Ukuran",
          shop17: "Label",
          shop18: "Jangkauan Pengiriman",
          shop19: "Harga",
          shop20: "Lihat Detail",
          shop21: "Lihat Produk Lainnya",
          kontak1: "HUBUNGI KAMI",
          kontak2: "Mari Mulai Proyek dengan HUGeARNS!",
          kontak3: "Cari Tahu Lebih Banyak Tentang Kami dan",
          kontak3b: "Kirimkan Brief Anda!",
          kontak4: "Lebih Lanjut",
          kontak5: "Klien kami",
        },
      },
    },
  });
