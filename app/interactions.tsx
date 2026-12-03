"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, Menu, X, Expand } from "lucide-react";
import { useRef, useState } from "react";
import { googleMapsUrl, site } from "../lib/site";

const links = [
  ["ana-sayfa", "Ana Sayfa"],
  ["hakkimizda", "Hakkımızda"],
  ["galeri", "Galeri"],
  ["iletisim", "İletişim"],
];

export function Navigation() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("ana-sayfa");
  const toggle = useRef<HTMLButtonElement>(null);

  return <nav aria-label="Ana menü" onKeyDown={(event) => {
    if (event.key === "Escape" && open) {
      setOpen(false);
      toggle.current?.focus();
    }
  }}>
    <button ref={toggle} className="menu-toggle icon-button" type="button" aria-label={open ? "Menüyü kapat" : "Menüyü aç"} aria-expanded={open} aria-controls="nav-list" onClick={() => setOpen(!open)}>
      {open ? <X /> : <Menu />}
    </button>
    <ul className={open ? "nav-list is-open" : "nav-list"} id="nav-list">
      {links.map(([id, label]) => <li key={id}>
        <a href={"#" + id} aria-current={active === id ? "location" : undefined} onClick={() => {
          setActive(id);
          setOpen(false);
        }}>{label}</a>
      </li>)}
      <li>
        <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer" onClick={() => {
          if (open) {
            setOpen(false);
            toggle.current?.focus();
          }
        }}>Konum</a>
      </li>
    </ul>
  </nav>;
}

export function Gallery() {
  const photos = site.images.gallery;
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const photo = photos[index];

  if (!photo) return null;

  function move(direction: number) {
    setIndex((current) => (current + direction + photos.length) % photos.length);
  }

  return <>
    <div className="gallery-grid">
      {photos.map((item, position) => <button key={item.src} className="gallery-item" type="button" aria-label={item.title + " fotoğrafını büyüt"} onClick={(event) => {
        opener.current = event.currentTarget;
        setIndex(position);
        dialog.current?.showModal();
      }}>
        <Image src={item.src} alt={item.alt} fill sizes="(max-width: 540px) 90vw, (max-width: 850px) 45vw, 380px" />
        <span className="photo-label">{item.title}<Expand size={19} aria-hidden="true" /></span>
      </button>)}
    </div>
    <dialog ref={dialog} className="lightbox" aria-label="Fotoğraf galerisi" onClose={() => opener.current?.focus()} onClick={(event) => {
      if (event.target === event.currentTarget) event.currentTarget.close();
    }} onKeyDown={(event) => {
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        move(event.key === "ArrowLeft" ? -1 : 1);
      }
    }}>
      <div className="lightbox-content">
        <button type="button" className="icon-button lightbox-close" aria-label="Fotoğrafı kapat" onClick={() => dialog.current?.close()} autoFocus><X /></button>
        <div className="lightbox-image"><Image src={photo.src} alt={photo.alt} fill sizes="90vw" /></div>
        <div className="lightbox-controls">
          <button type="button" className="icon-button" aria-label="Önceki fotoğraf" onClick={() => move(-1)} disabled={photos.length < 2}><ChevronLeft /></button>
          <span aria-live="polite">{photo.title} · {index + 1} / {photos.length}</span>
          <button type="button" className="icon-button" aria-label="Sonraki fotoğraf" onClick={() => move(1)} disabled={photos.length < 2}><ChevronRight /></button>
        </div>
      </div>
    </dialog>
  </>;
}
