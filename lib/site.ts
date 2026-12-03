export const site = {
  name: "Çiçek Oto Yıkama Kuaför",
  owner: "Ramazan Çiçek",
  phone: "+90 506 108 46 05",
  telephone: "+905061084605",
  address: "Borlu Sanayi Sitesi, Köprübaşı / Manisa",
  slogan: "Aracınız Bize Emanet!",
  links: {
    instagram: "",
    facebook: "",
    googleMapsUrl: "https://share.google/syxuJrvKpdn6H2FKN",
  },
  images: {
    hero: "/images/hero.jpg",
    about: {
      src: "/images/about.jpg",
      alt: "Otomobile basınçlı suyla dış temizlik uygulanırken",
    },
    galleryDescription: "Temizlik ve araç bakımından temsili kareler.",
    gallery: [
      { src: "/images/exterior.jpg", alt: "Köpükle kaplanan otomobil", title: "Dış Yıkama" },
      { src: "/images/interior.jpg", alt: "Temizlenmiş otomobil içi", title: "İç Temizlik" },
      { src: "/images/detail.jpg", alt: "Su damlalarıyla kaplı otomobilin farı", title: "Araç Bakımı" },
    ],
  },
};

export const { googleMapsUrl } = site.links;
export const whatsappUrl = "https://wa.me/" + site.telephone.replace(/\D/g, "");
export const phoneUrl = "tel:" + site.telephone;
