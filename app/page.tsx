import Image from "next/image";
import { MapPin, MessageCircle, Navigation as Directions, Phone, Star, UserRound } from "lucide-react";
import { googleMapsUrl, phoneUrl, site, whatsappUrl } from "../lib/site";
import { Gallery, Navigation } from "./interactions";

export const revalidate = 86400;

function Brand() {
  return <a href="#ana-sayfa" className="brand" aria-label={site.name}>
    <Image src="/images/cicek-kartvizit-logo.webp" width={156} height={64} alt="" />
  </a>;
}

export default function Home() {
  const year = new Intl.DateTimeFormat("tr-TR", { year: "numeric", timeZone: "Europe/Istanbul" }).format(new Date());
  return <>
    <header className="site-header">
      <div className="wrap header-inner">
        <Brand />
        <Navigation />
        <a className="button header-phone" href={phoneUrl}><Phone size={17} /> <span>Hemen Ara</span></a>
      </div>
    </header>
    <main id="ana-sayfa">
      <section className="hero" aria-labelledby="hero-title">
        <Image className="hero-photo" src={site.images.hero} alt="" fill preload sizes="100vw" />
        <div className="wrap hero-inner">
          <p className="eyebrow"><MapPin size={16} /> Köprübaşı, Manisa</p>
          <h1 id="hero-title">ÇİÇEK OTO<br />YIKAMA <span>KUAFÖR</span></h1>
          <p className="hero-slogan">{site.slogan}</p>
          <div className="actions">
            <a className="button primary" href={phoneUrl}><Phone size={18} /> Hemen Ara</a>
            <a className="button secondary" href={googleMapsUrl} target="_blank" rel="noopener noreferrer"><Directions size={18} /> Yol Tarifi Al</a>
          </div>
        </div>
      </section>
      <section className="wrap about section" id="hakkimizda">
        <div className="about-photo"><Image src={site.images.about.src} alt={site.images.about.alt} fill sizes="(max-width: 850px) 90vw, 560px" /></div>
        <div className="about-copy">
          <p className="eyebrow">Hakkımızda</p>
          <h2>Her detayda <span>özen.</span></h2>
          <p>Çiçek Oto Yıkama Kuaför olarak aracınızın iç ve dış temizliğine aynı titizlikle yaklaşıyoruz. İlk yıkamadan son kontrole kadar ayrıntılara dikkat ediyor, aracınızı temiz ve özenli bir şekilde teslim etmeyi önemsiyoruz.</p>
          <p>Borlu Sanayi Sitesi’nde, Ramazan Çiçek’in işletmesinde müşterilerimizin araçlarını gönül rahatlığıyla emanet edebileceği bir hizmet sunmayı hedefliyoruz.</p>
        </div>
      </section>
      <section className="gallery-section section" id="galeri">
        <div className="wrap">
          <div className="gallery-heading"><h2>Fotoğraf <span>galerisi.</span></h2>{site.images.galleryDescription && <p>{site.images.galleryDescription}</p>}</div>
          <Gallery />
        </div>
      </section>
      <section className="wrap section contact" id="iletisim">
        <div>
          <h2>Bize <span>ulaşın.</span></h2>
          <p>Aracınızın temizliği için bizi arayabilir veya WhatsApp üzerinden yazabilirsiniz.</p>
          <div className="actions">
            <a className="button primary" href={phoneUrl}><Phone size={18} /> Telefonla Ara</a>
            <a className="button secondary" href={whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={18} /> WhatsApp</a>
            <a className="button secondary review-link" href={googleMapsUrl} target="_blank" rel="noopener noreferrer"><Star size={18} /> Google'da Bizi Değerlendirin</a>
          </div>
        </div>
        <address className="contact-details">
          <div><UserRound size={21} /><span><small>İşletme sahibi</small>{site.owner}</span></div>
          <div><Phone size={21} /><span><small>Telefon</small><a href={phoneUrl}>{site.phone}</a></span></div>
          <div><MapPin size={21} /><span><small>Adres</small><a href={googleMapsUrl} target="_blank" rel="noopener noreferrer">{site.address}</a></span></div>
        </address>
      </section>
    </main>
    <footer>
      <div className="wrap footer-top">
        <Brand />
        <address><a href={phoneUrl}>{site.phone}</a><span>{site.address}</span></address>
        <div className="socials">
          {site.links.instagram && <a className="button secondary" href={site.links.instagram} target="_blank" rel="noreferrer">Instagram</a>}
          {site.links.facebook && <a className="button secondary" href={site.links.facebook} target="_blank" rel="noreferrer">Facebook</a>}
          <a className="icon-button map-link" href={googleMapsUrl} target="_blank" rel="noopener noreferrer" aria-label="Google Haritalar"><MapPin size={19} /></a>
        </div>
      </div>
      <div className="wrap copyright">© {year} {site.name}. Tüm hakları saklıdır.</div>
    </footer>
  </>;
}
