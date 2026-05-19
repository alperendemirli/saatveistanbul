"use client";
import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, MessageCircle, Search, X } from "lucide-react";

const LINKS = {
  whatsapp: "https://wa.me/905325946197?text=Merhaba,%20bilgi%20almak%20istiyorum.",
  whatsappBuy: "https://wa.me/905325946197?text=Merhaba,%20saat%20almak%20istiyorum.",
  whatsappSell: "https://wa.me/905325946197?text=Merhaba,%20saat%20satmak%20istiyorum.",
  instagram: "https://instagram.com/saatveistanbul",
  sahibinden: "https://www.sahibinden.com/arama?userId=aQCA0odIOIdK2lMYlOWSWpQ",
  phone: "tel:+905325946197",
  phoneLabel: "+90 532 594 61 97",
  address: "Barış Mah. İzmir Cad. No:18 Kat:8 D:72 Beylikdüzü/İstanbul",
};

const img = {
  hero: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=2200&q=90",
  macro: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=1800&q=90",
  wrist: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=1800&q=90",
  desk: "https://images.unsplash.com/photo-1539874754764-5a96559165b0?auto=format&fit=crop&w=1800&q=90",
  collection: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=1800&q=90",
  detail: "https://images.unsplash.com/photo-1612817159949-195b6eb9e31a?auto=format&fit=crop&w=1800&q=90",
};

const nav = [
  ["home", "Ana Sayfa"],
  ["about", "Hakkımızda"],
  ["brands", "Markalar"],
  ["trade", "Sat / Al"],
  ["contact", "İletişim"],
] as const;

type Page = (typeof nav)[number][0];

const featuredBrands = ["Rolex", "Omega", "Patek Philippe", "IWC", "Tudor", "Breitling", "Longines", "Tag Heuer"];

const brandTexts = [
  ["ROLEX", "Saatçiliğin zirvesi. 1905'ten bu yana hassasiyetin ve prestijin simgesi olan Rolex, yalnızca bir saat değil; bir statü ve yatırım aracıdır. İkinci el Rolex, doğru modelde ve doğru koşullarda değerini koruyabilen nadir nesnelerden biridir."],
  ["OMEGA", "Ay’a giden ilk saat. Speedmaster mirasıyla tarihe yazılan Omega; Seamaster serisiyle derin sulara inen, Constellation serisiyle zarifleşen bir İsviçre efsanesidir."],
  ["PATEK PHILIPPE", "Koleksiyonculuk dünyasının en prestijli adı. Miras, nadirlik, zanaatkârlık ve uzun vadeli değer algısıyla saat dünyasında özel bir yere sahiptir."],
  ["IWC SCHAFFHAUSEN", "İsviçre'nin kuzeyinden, mühendislik ve estetiği buluşturan bir marka. Pilot saatleriyle efsaneleşen IWC, sadeliği ve dayanıklılığı bir arada sunar."],
  ["TUDOR", "Rolex’in kardeş markası. Aynı DNA, daha erişilebilir bir kapı. Black Bay ve Pelagos serileriyle koleksiyoncular arasında hızla yükselen bir değer."],
  ["BREITLING", "Havacılığın saati. Chronograph ustası. Navitimer'ın ikonik kadranı, 70 yılı aşkın bir süredir pilot kökenli saat kültürünün merkezindedir."],
  ["LONGINES", "1832'den bu yana zarafet ve hassasiyetin birlikteliği. Klasik çizginin en güvenilir İsviçre markalarından biridir."],
  ["TAG HEUER", "Yarış pistlerinden gelen dinamizm. Carrera ve Monaco serileriyle hız, performans ve popüler kültürü bir arada anlatır."],
] as const;

const extraBrands = ["Cartier", "Jaeger-LeCoultre", "Panerai", "Seiko", "Grand Seiko", "Tissot", "Rado", "Frederique Constant"];

function InstagramIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="18" height="18" x="3" y="3" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

function SmokeTests() {
  const tests = [
    nav.length === 5,
    featuredBrands.includes("Rolex"),
    brandTexts.length >= 8,
    LINKS.instagram.includes("saatveistanbul"),
    LINKS.whatsappSell.includes("satmak"),
    LINKS.whatsappBuy.includes("almak"),
    LINKS.phoneLabel.includes("532"),
  ];

  return <span data-testid="smoke-tests" data-pass={tests.every(Boolean) ? "true" : "false"} className="hidden" />;
}

function Fade({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 42, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-12%" }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function PageWrap({ children }: { children: React.ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
      {children}
    </motion.div>
  );
}

function Visual({ src, className = "", alt = "ikinci el lüks saat istanbul" }: { src: string; className?: string; alt?: string }) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <img src={src} alt={alt} className="h-full w-full object-cover transition duration-[1600ms] hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
    </div>
  );
}

function Header({ page, setPage }: { page: Page; setPage: (p: Page) => void }) {
  const [open, setOpen] = useState(false);

  const go = (p: Page) => {
    setPage(p);
    setOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-5 py-5 md:px-8">
      <div className="mx-auto flex max-w-[96rem] items-center justify-between rounded-full border border-white/20 bg-[#15110d]/58 px-5 py-3 text-[#f8f1e8] shadow-[0_22px_90px_rgba(0,0,0,.22)] backdrop-blur-2xl">
        <button onClick={() => go("home")} className="flex items-center gap-3 text-left">
          <span className="grid h-10 w-10 place-items-center rounded-full border border-[#d6b16c]/50 bg-[#d6b16c]/15 font-serif tracking-widest text-[#f1cd87]">Sİ</span>
          <span>
            <span className="block font-serif text-lg">Saat ve İstanbul</span>
            <span className="block text-[.58rem] uppercase tracking-[.38em] text-white/45">Zamanın izini sürmek</span>
          </span>
        </button>

        <nav className="hidden gap-7 text-[.65rem] uppercase tracking-[.26em] text-white/58 lg:flex">
          {nav.map(([key, label]) => (
            <button key={key} onClick={() => go(key)} className={`transition hover:text-[#f1cd87] ${page === key ? "text-[#f1cd87]" : ""}`}>
              {label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a href={LINKS.whatsapp} className="hidden rounded-full bg-[#f5efe3] px-5 py-3 text-xs font-bold uppercase tracking-[.18em] text-[#15110d] transition hover:bg-[#f1cd87] md:inline-flex">WhatsApp</a>
          <button onClick={() => setOpen(!open)} className="grid h-10 w-10 place-items-center rounded-full border border-white/15 lg:hidden">{open ? <X size={18} /> : <Menu size={18} />}</button>
        </div>
      </div>

      {open && (
        <div className="mx-auto mt-3 max-w-[96rem] rounded-[2rem] border border-white/15 bg-[#15110d]/92 p-4 text-[#f8f1e8] backdrop-blur-2xl lg:hidden">
          {nav.map(([key, label]) => (
            <button key={key} onClick={() => go(key)} className="block w-full rounded-2xl px-4 py-4 text-left text-sm uppercase tracking-[.2em] text-white/70">
              {label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}

function Home({ setPage }: { setPage: (p: Page) => void }) {
  return (
    <PageWrap>
      <section className="relative min-h-screen overflow-hidden bg-[#120f0b] text-[#f8f1e8]">
        <img src={img.hero} alt="ikinci el saat istanbul" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#120f0b_0%,rgba(18,15,11,.82)_45%,rgba(18,15,11,.18)_100%),linear-gradient(180deg,transparent,#120f0b_95%)]" />
        <div className="relative z-10 mx-auto flex min-h-screen max-w-[96rem] flex-col justify-end px-5 pb-24 pt-36 md:px-8">
          <Fade className="max-w-6xl">
            <p className="mb-7 text-[.68rem] uppercase tracking-[.42em] text-[#f1cd87]">İstanbul’un en seçkin ikinci el saat koleksiyonu</p>
            <h1 className="font-serif text-[clamp(4.2rem,12vw,13rem)] font-light leading-[.76] tracking-[-.085em]">Zamanın<br /><em className="text-[#e4bf7b]">İzini</em><br />Sürmek</h1>
            <p className="mt-9 max-w-3xl text-xl leading-9 text-white/65">Saat ve İstanbul; ikinci el saat alım-satımında kurumsal kimlik, güven ve editöryal deneyim üzerine kurulu İstanbul merkezli bir markadır.</p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a href={LINKS.sahibinden} className="inline-flex items-center justify-center gap-2 rounded-full bg-[#f5efe3] px-7 py-4 text-xs font-bold uppercase tracking-[.18em] text-[#15110d] hover:bg-[#f1cd87]">Koleksiyonu Keşfet <ArrowUpRight size={16} /></a>
              <button onClick={() => setPage("trade")} className="rounded-full border border-white/24 px-7 py-4 text-xs font-bold uppercase tracking-[.18em] text-white/82 backdrop-blur-xl hover:bg-white/10">Saatinizi Satın</button>
            </div>
          </Fade>
        </div>
      </section>

      <section className="bg-[#f5efe3] px-5 py-24 text-[#15110d] md:px-8">
        <Fade className="mx-auto max-w-[96rem] border-y border-[#15110d]/14 py-16 text-center">
          <p className="font-serif text-[clamp(3rem,7vw,8rem)] leading-[.9] tracking-[-.07em]">Her saat bir hikâye taşır. Biz o hikayelerin emanetçisiyiz.</p>
        </Fade>
      </section>

      <section className="bg-[#f5efe3] px-5 pb-28 text-[#15110d] md:px-8">
        <div className="mx-auto max-w-[96rem]">
          <Fade className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <h2 className="max-w-3xl font-serif text-[clamp(3rem,7vw,7rem)] font-light leading-[.86] tracking-[-.07em]">Koleksiyonumuzda Yer Alan Markalar</h2>
            <button onClick={() => setPage("brands")} className="w-fit border-b border-[#15110d]/40 pb-1 text-xs font-bold uppercase tracking-[.22em]">Ve daha fazlası →</button>
          </Fade>
          <div className="mt-14 grid grid-cols-2 gap-px bg-[#15110d]/14 md:grid-cols-4">
            {featuredBrands.map((brand) => <div key={brand} className="bg-[#f5efe3] p-8 text-center font-serif text-3xl tracking-[-.04em] md:p-12 md:text-5xl">{brand}</div>)}
          </div>
        </div>
      </section>

      <section className="grid bg-[#15110d] text-[#f8f1e8] lg:grid-cols-2">
        <Visual src={img.macro} className="min-h-[36rem]" />
        <div className="px-5 py-24 md:px-14 lg:py-32">
          <Fade>
            <p className="text-[.68rem] uppercase tracking-[.42em] text-[#f1cd87]">Neden Saat ve İstanbul?</p>
            <h2 className="mt-5 font-serif text-[clamp(3rem,7vw,7rem)] font-light leading-[.86] tracking-[-.07em]">Güven, lüks saat ticaretinin ilk şartıdır.</h2>
          </Fade>
          <div className="mt-12 divide-y divide-white/14 border-y border-white/14">
            {[
              ["Uzman Değerlendirme", "Her saat, deneyimli gözlerle incelenir. Özgünlüğü ve işlevselliği onaylanmadan koleksiyona girmez."],
              ["Güvenli Alışveriş", "Alıcı ve satıcı arasında köprü kuruyoruz. Şeffaflık her işlemin temelidir."],
              ["İstanbul’un Kalbinden", "Şehrin ruhunu taşıyan bir koleksiyon. Yerel uzmanlık, evrensel standart."],
            ].map(([title, text]) => (
              <Fade key={title}>
                <div className="py-8"><h3 className="font-serif text-3xl">{title}</h3><p className="mt-3 max-w-xl leading-7 text-white/55">{text}</p></div>
              </Fade>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f5efe3] px-5 py-28 text-[#15110d] md:px-8">
        <div className="mx-auto grid max-w-[96rem] gap-6 md:grid-cols-2">
          <Fade><Visual src={img.collection} className="h-[34rem] rounded-[3rem]" /></Fade>
          <Fade delay={0.06} className="flex flex-col justify-between rounded-[3rem] bg-[#15110d] p-8 text-[#f8f1e8] md:p-12">
            <div><p className="text-[.68rem] uppercase tracking-[.42em] text-[#f1cd87]">@saatveistanbul</p><h2 className="mt-5 font-serif text-6xl leading-[.9] tracking-[-.06em]">Saatlerin dünyasına adım atın.</h2><p className="mt-6 max-w-xl leading-8 text-white/58">Her kadranın arkasında bir hikâye var. Yeni gelenler, seçili modeller ve saat dünyasından içerikler için bizi Instagram'da takip edin.</p></div>
            <a href={LINKS.instagram} className="mt-10 inline-flex w-fit items-center gap-2 rounded-full bg-[#f5efe3] px-6 py-4 text-xs font-bold uppercase tracking-[.18em] text-[#15110d]">Bizi Takip Edin <InstagramIcon className="h-4 w-4" /></a>
          </Fade>
        </div>
      </section>

      <section className="bg-[#ded4c2] px-5 py-24 text-[#15110d] md:px-8">
        <Fade className="mx-auto max-w-[96rem] text-center">
          <h2 className="font-serif text-[clamp(3rem,7vw,7rem)] font-light tracking-[-.07em]">Güncel Koleksiyon</h2>
          <p className="mx-auto mt-6 max-w-3xl text-xl leading-9 text-[#15110d]/62">Sahibinden.com üzerinden sürekli güncellenen ilanlarımızı inceleyin. Her saat, sayfasında detaylı fotoğraf ve durum bilgisiyle listelenmektedir.</p>
          <a href={LINKS.sahibinden} className="mt-9 inline-flex items-center gap-2 rounded-full bg-[#15110d] px-7 py-4 text-xs font-bold uppercase tracking-[.18em] text-[#f5efe3]">Tüm İlanları Gör <ArrowUpRight size={15} /></a>
        </Fade>
      </section>
    </PageWrap>
  );
}

function About({ setPage }: { setPage: (p: Page) => void }) {
  return (
    <PageWrap>
      <section className="relative min-h-[86vh] bg-[#15110d] px-5 pt-40 text-[#f8f1e8] md:px-8 md:pt-48">
        <img src={img.wrist} className="absolute inset-0 h-full w-full object-cover opacity-45" alt="ikinci el saat koleksiyonu istanbul" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#15110d] via-[#15110d]/80 to-transparent" />
        <div className="relative z-10 mx-auto max-w-[96rem]"><Fade><p className="text-[.68rem] uppercase tracking-[.42em] text-[#f1cd87]">Hakkımızda</p><h1 className="mt-5 max-w-6xl font-serif text-[clamp(4rem,10vw,11rem)] font-light leading-[.78] tracking-[-.085em]">Saat ve İstanbul — İki Tutku, Bir Hikâye</h1><p className="mt-9 max-w-3xl text-3xl leading-tight text-white/70">Zamanı koleksiyona dönüştürmek bir sanattır.</p></Fade></div>
      </section>

      <section className="bg-[#f5efe3] px-5 py-28 text-[#15110d] md:px-8">
        <div className="mx-auto grid max-w-[96rem] gap-14 lg:grid-cols-[.85fr_1.15fr]">
          <Fade><Visual src={img.desk} className="h-[44rem] rounded-[3rem]" /></Fade>
          <div className="space-y-10 text-xl leading-10 text-[#15110d]/65">
            <Fade><p>Saat ve İstanbul, yıllar içinde birikim haline gelen bir tutkudan doğdu. İkinci el bir saatin değeri yalnızca mekanizmasında değil, taşıdığı geçmişte, üretildiği dönemin ruhunda ve el değiştirdiği her anda gizlidir.</p></Fade>
            <Fade delay={0.05}><p>İstanbul gibi bir şehirde — katmanları, hikayeleri ve zamana direnen mimarisiyle — saat koleksiyonculuğunun özel bir yeri olduğuna inanıyoruz. Her kadranın arkasında bir zanaatkâr var. Her kordona bir anı işlenmiş.</p></Fade>
            <Fade delay={0.1}><p>Biz bu dünyayı daha erişilebilir, daha güvenilir ve daha keyifli kılmak için buradayız. Saatini satmak isteyene doğru değeri, almak isteyene doğru saati, merak edene ise bu dünyanın kapılarını açmak istiyoruz.</p></Fade>
          </div>
        </div>
      </section>

      <section className="bg-[#15110d] px-5 py-28 text-[#f8f1e8] md:px-8">
        <div className="mx-auto max-w-[96rem]">
          <Fade><h2 className="font-serif text-[clamp(3rem,7vw,7rem)] font-light tracking-[-.07em]">Değerlerimiz</h2></Fade>
          <div className="mt-12 grid gap-px bg-white/14 md:grid-cols-3">
            {[
              ["Özgünlük", "Koleksiyonumuzdaki her saat gerçekliği doğrulanmış parçalardan oluşur. Şüphe duyduğumuz hiçbir ürünü tavsiye etmeyiz."],
              ["Uzmanlık", "Yıllara dayanan deneyim ve tutkuyla kazanılmış bilgi birikimi. Hangi marka olursa olsun, saatin hikâyesini okumayı biliriz."],
              ["Şeffaflık", "Fiyat, durum, tarihçe — her şey açık, her şey dürüst. Alıcı ve satıcı arasında güveni inşa etmek önceliğimizdir."],
            ].map(([title, text]) => <Fade key={title}><div className="bg-[#15110d] p-8 md:p-12"><h3 className="font-serif text-4xl">{title}</h3><p className="mt-5 leading-8 text-white/55">{text}</p></div></Fade>)}
          </div>
          <Fade className="mt-20 grid gap-6 text-center md:grid-cols-4">
            {["500+ Satılan Saat", "50+ Marka", "5 Yıl Deneyim", "%100 Müşteri Memnuniyeti"].map((item) => <div key={item} className="border-t border-white/14 pt-6 font-serif text-3xl">{item}</div>)}
          </Fade>
          <button onClick={() => setPage("contact")} className="mt-16 rounded-full bg-[#f5efe3] px-7 py-4 text-xs font-bold uppercase tracking-[.18em] text-[#15110d]">Bizimle İletişime Geçin</button>
        </div>
      </section>
    </PageWrap>
  );
}

function Brands({ setPage }: { setPage: (p: Page) => void }) {
  return (
    <PageWrap>
      <section className="bg-[#f5efe3] px-5 pb-16 pt-40 text-[#15110d] md:px-8 md:pt-48">
        <div className="mx-auto max-w-[96rem]"><Fade><p className="text-[.68rem] uppercase tracking-[.42em] text-[#94723a]">Markalar</p><h1 className="mt-5 max-w-6xl font-serif text-[clamp(4rem,10vw,11rem)] font-light leading-[.78] tracking-[-.085em]">Koleksiyonumuzda Yer Alan Markalar</h1><p className="mt-9 max-w-4xl text-xl leading-9 text-[#15110d]/62">Dünyanın en köklü saat markalarından seçkin parçalar. Her marka, kendi döneminin ve felsefesinin yansıması. Aşağıdaki markalar, geçmişte ve günümüzde koleksiyonumuzda yer almış ya da aktif olarak aradığımız referans noktalarıdır.</p></Fade></div>
      </section>

      <section className="bg-[#f5efe3] px-5 pb-28 md:px-8">
        <div className="mx-auto grid max-w-[96rem] gap-6 lg:grid-cols-2">
          {brandTexts.map(([name, text], index) => (
            <Fade key={name} delay={(index % 2) * 0.05}>
              <div className="relative min-h-[26rem] overflow-hidden rounded-[3rem] bg-[#15110d] p-8 text-[#f8f1e8]">
                <img src={index % 3 === 0 ? img.collection : index % 3 === 1 ? img.macro : img.wrist} alt={`ikinci el ${name} istanbul`} className="absolute inset-0 h-full w-full object-cover opacity-28" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#15110d] via-[#15110d]/75 to-transparent" />
                <div className="relative z-10 flex min-h-[20rem] flex-col justify-end"><h2 className="font-serif text-5xl tracking-[-.055em]">{name}</h2><p className="mt-5 max-w-xl leading-8 text-white/58">{text}</p></div>
              </div>
            </Fade>
          ))}
        </div>
        <Fade className="mx-auto mt-14 max-w-[96rem]"><p className="mb-5 text-[.68rem] uppercase tracking-[.42em] text-[#94723a]">Ek Markalar</p><div className="flex flex-wrap gap-3">{extraBrands.map((brand) => <span key={brand} className="rounded-full border border-[#15110d]/15 px-5 py-3 text-sm">{brand}</span>)}</div><button onClick={() => setPage("contact")} className="mt-10 rounded-full bg-[#15110d] px-7 py-4 text-xs font-bold uppercase tracking-[.18em] text-[#f5efe3]">Aradığınız marka yok mu? Bize Yazın</button></Fade>
      </section>
    </PageWrap>
  );
}

function Trade() {
  const tradeCards = [
    ["SATMAK İSTİYORUM", "Saatinizi Satın", "Saatinizin gerçek değerini biliyor musunuz? Çekmecede beklemeye son verin. Uzman değerlendirmemizle saatinizi doğru fiyata, doğru alıcıyla buluşturalım.", LINKS.whatsappSell, "WhatsApp'tan Ulaşın", img.desk],
    ["ALMAK İSTİYORUM", "Saat Arayın", "Aradığınız modeli bulamıyor musunuz? Bütçenize ve zevkinize uygun saati sizin için arayabiliriz. Güncel ilanlarımızı Sahibinden.com üzerinden takip edebilir, özel talepleriniz için doğrudan bizimle iletişime geçebilirsiniz.", LINKS.whatsappBuy, "WhatsApp'tan Sorun", img.collection],
  ] as const;

  const faqs = [
    ["Saatimin orijinalliği nasıl doğrulanır?", "Deneyimli gözümüz ve uluslararası referans kaynaklarımızla her saati inceliyoruz. Şüphe duyduğumuz hiçbir parçayı koleksiyona almıyor ya da tavsiye etmiyoruz."],
    ["Kargolama güvenli mi?", "Sigortalı ve izlenebilir kargo seçenekleriyle teslim ediyoruz. Teslimata kadar her adımı birlikte takip ediyoruz."],
    ["Fiyat pazarlık edilebilir mi?", "Her saat için gerçekçi ve adil bir fiyatlandırma yapıyoruz. Makul tekliflere her zaman açığız."],
    ["Hangi ödeme yöntemlerini kabul ediyorsunuz?", "Banka havalesi ve EFT ile çalışıyoruz. Güvenli ödeme için ayrıntıları WhatsApp üzerinden paylaşıyoruz."],
  ] as const;

  return (
    <PageWrap>
      <section className="relative min-h-[86vh] bg-[#15110d] px-5 pt-40 text-[#f8f1e8] md:px-8 md:pt-48">
        <img src={img.detail} className="absolute inset-0 h-full w-full object-cover opacity-48" alt="ikinci el saat al sat istanbul" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#15110d] via-[#15110d]/82 to-transparent" />
        <div className="relative z-10 mx-auto max-w-[96rem]"><Fade><p className="text-[.68rem] uppercase tracking-[.42em] text-[#f1cd87]">Sat / Al</p><h1 className="mt-5 max-w-6xl font-serif text-[clamp(4rem,10vw,11rem)] font-light leading-[.78] tracking-[-.085em]">Saatinizi Doğru Ellere Bırakın</h1><p className="mt-9 max-w-3xl text-2xl leading-10 text-white/66">Satmak mı, almak mı istiyorsunuz? Her iki yolda da yanınızdayız.</p></Fade></div>
      </section>

      <section className="bg-[#f5efe3] px-5 py-28 text-[#15110d] md:px-8">
        <div className="mx-auto grid max-w-[96rem] gap-6 lg:grid-cols-2">
          {tradeCards.map(([eyebrow, title, description, href, cta, src]) => (
            <Fade key={title}>
              <div className="relative min-h-[42rem] overflow-hidden rounded-[3rem] bg-[#15110d] p-8 text-[#f8f1e8]">
                <img src={src} className="absolute inset-0 h-full w-full object-cover opacity-58" alt={title} />
                <div className="absolute inset-0 bg-gradient-to-t from-[#15110d] via-[#15110d]/55 to-transparent" />
                <div className="relative z-10 flex min-h-[36rem] flex-col justify-end"><p className="text-[.68rem] uppercase tracking-[.42em] text-[#f1cd87]">{eyebrow}</p><h2 className="mt-4 font-serif text-6xl tracking-[-.06em]">{title}</h2><p className="mt-6 max-w-xl leading-8 text-white/62">{description}</p><a href={href} className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-[#f5efe3] px-6 py-4 text-xs font-bold uppercase tracking-[.18em] text-[#15110d]">{cta} <ArrowUpRight size={15} /></a></div>
              </div>
            </Fade>
          ))}
        </div>
      </section>

      <section className="bg-[#ded4c2] px-5 py-28 text-[#15110d] md:px-8">
        <div className="mx-auto max-w-[96rem]"><Fade><h2 className="font-serif text-[clamp(3rem,7vw,7rem)] font-light tracking-[-.07em]">Aklınızdaki Sorular</h2></Fade><div className="mt-10 divide-y divide-[#15110d]/16 border-y border-[#15110d]/16">{faqs.map(([question, answer]) => <Fade key={question}><div className="grid gap-5 py-9 md:grid-cols-[.8fr_1.2fr]"><h3 className="font-serif text-3xl">{question}</h3><p className="leading-8 text-[#15110d]/62">{answer}</p></div></Fade>)}</div></div>
      </section>
    </PageWrap>
  );
}

function Contact() {
  const cards = [
    [MessageCircle, "WhatsApp", "Hızlı yanıt için tercih ettiğimiz kanal. Saat görselleri, fiyat soruları ve alım-satım teklifleri için bize yazın.", LINKS.whatsapp, "Hemen Yaz"],
    [InstagramIcon, "Instagram", "Koleksiyonumuzdan ilham almak, yeni gelenleri takip etmek ve saat dünyasından içerikler için bizi Instagram'da bulun.", LINKS.instagram, "Profili Ziyaret Et"],
    [Search, "Sahibinden", "Güncel ilanlarımızın tamamı Sahibinden.com üzerinde. Fiyatlar, fotoğraflar ve detaylı açıklamalar için profil sayfamıza göz atın.", LINKS.sahibinden, "İlanları Gör"],
  ] as const;

  return (
    <PageWrap>
      <section className="relative min-h-screen bg-[#15110d] px-5 py-36 text-[#f8f1e8] md:px-8">
        <img src={img.macro} className="absolute inset-0 h-full w-full object-cover opacity-52" alt="saat ve istanbul iletişim" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#15110d] via-[#15110d]/86 to-[#15110d]/35" />
        <div className="relative z-10 mx-auto max-w-[96rem]">
          <Fade><p className="text-[.68rem] uppercase tracking-[.42em] text-[#f1cd87]">İletişim</p><h1 className="mt-5 font-serif text-[clamp(4rem,10vw,12rem)] font-light leading-[.76] tracking-[-.085em]">Konuşalım</h1><p className="mt-9 max-w-3xl text-xl leading-9 text-white/62">Bir sorunuz mu var? Satmak ya da almak mı istiyorsunuz? En hızlı cevabı WhatsApp üzerinden alırsınız.</p>
            <p className="mt-5 max-w-2xl text-base leading-8 text-white/48">{LINKS.address}</p></Fade>
          <Fade className="mt-12 grid gap-5 md:grid-cols-3">
            {cards.map(([Icon, title, description, href, cta]) => (
              <div key={title} className="rounded-[2.2rem] border border-white/14 bg-black/30 p-7 backdrop-blur-xl"><Icon className="h-6 w-6 text-[#f1cd87]" /><h2 className="mt-6 font-serif text-3xl">{title}</h2><p className="mt-4 leading-7 text-white/55">{description}</p><a href={href} className="mt-7 inline-flex items-center gap-2 border-b border-white/30 pb-1 text-xs font-bold uppercase tracking-[.18em]">{cta} <ArrowUpRight size={14} /></a></div>
            ))}
          </Fade>
          <Fade className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a href={LINKS.phone} className="inline-flex w-fit items-center justify-center rounded-full border border-white/18 px-6 py-4 text-xs font-bold uppercase tracking-[.18em] text-white/80 backdrop-blur-xl transition hover:bg-white/10">{LINKS.phoneLabel}</a>
            <a href={LINKS.whatsappBuy} className="inline-flex w-fit items-center justify-center rounded-full bg-[#f5efe3] px-6 py-4 text-xs font-bold uppercase tracking-[.18em] text-[#15110d] transition hover:bg-[#f1cd87]">Saat Almak İstiyorum</a>
            <a href={LINKS.whatsappSell} className="inline-flex w-fit items-center justify-center rounded-full bg-[#f1cd87] px-6 py-4 text-xs font-bold uppercase tracking-[.18em] text-[#15110d] transition hover:bg-[#f5efe3]">Saat Satmak İstiyorum</a>
          </Fade>
          <Fade className="mt-12 max-w-3xl rounded-[2.2rem] border border-white/14 bg-black/30 p-7 backdrop-blur-xl"><h2 className="font-serif text-4xl">İletişim Formu</h2><div className="mt-6 grid gap-4"><input placeholder="Ad Soyad" className="rounded-2xl border border-white/12 bg-white/8 px-5 py-4 outline-none placeholder:text-white/34" /><input placeholder="E-posta" className="rounded-2xl border border-white/12 bg-white/8 px-5 py-4 outline-none placeholder:text-white/34" /><textarea placeholder="Mesaj" className="min-h-36 rounded-2xl border border-white/12 bg-white/8 px-5 py-4 outline-none placeholder:text-white/34" /><button className="w-fit rounded-full bg-[#f5efe3] px-7 py-4 text-xs font-bold uppercase tracking-[.18em] text-[#15110d]">Gönder</button></div></Fade>
        </div>
      </section>
    </PageWrap>
  );
}

function Footer({ setPage }: { setPage: (p: Page) => void }) {
  const year = useMemo(() => new Date().getFullYear(), []);

  return (
    <footer className="bg-[#15110d] px-5 py-10 text-[#f8f1e8]/45 md:px-8">
      <div className="mx-auto grid max-w-[96rem] gap-8 border-t border-white/10 pt-8 md:grid-cols-3">
        <div><p className="font-serif text-2xl text-[#f8f1e8]">Saat ve İstanbul</p><p className="mt-2">Zamanın izini sürmek.</p><p className="mt-3 max-w-xs text-sm leading-6 text-[#f8f1e8]/36">{LINKS.address}</p></div>
        <div className="flex flex-wrap gap-4">{nav.map(([key, label]) => <button key={key} onClick={() => { setPage(key); window.scrollTo({ top: 0, behavior: "smooth" }); }}>{label}</button>)}</div>
        <div className="flex gap-5 md:justify-end"><a href={LINKS.instagram}>Instagram</a><a href={LINKS.sahibinden}>Sahibinden</a><a href={LINKS.whatsapp}>WhatsApp</a></div>
        <p className="md:col-span-3">© {year} Saat ve İstanbul · Tüm hakları saklıdır.</p>
      </div>
    </footer>
  );
}

export default function SaatVeIstanbulWebsiteDemo() {
  const [page, setPage] = useState<Page>("home");

  return (
    <main className="min-h-screen bg-[#f5efe3] text-[#15110d] selection:bg-[#15110d] selection:text-[#f5efe3]">
      <SmokeTests />
      <div className="pointer-events-none fixed inset-0 z-[60] opacity-[.045] [background-image:radial-gradient(#000_0.8px,transparent_0.8px)] [background-size:4px_4px]" />
      <Header page={page} setPage={setPage} />
      <AnimatePresence mode="wait">
        <div key={page}>
          {page === "home" && <Home setPage={setPage} />}
          {page === "about" && <About setPage={setPage} />}
          {page === "brands" && <Brands setPage={setPage} />}
          {page === "trade" && <Trade />}
          {page === "contact" && <Contact />}
        </div>
      </AnimatePresence>
      <Footer setPage={setPage} />
    </main>
  );
}
