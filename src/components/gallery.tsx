"use client";

import { useLanguage } from "@/components/language";
import Image from "next/image";
import { assetPath } from "@/asset-path";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type TouchEvent } from "react";
import { ChevronLeft, ChevronRight, Maximize2, Play, X, ZoomIn, ZoomOut } from "lucide-react";
import type { Slide } from "@/projects";

export function Gallery({ slides, name }: { slides: Slide[]; name: string }) {
  const { t } = useLanguage();
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [viewerOpen, setViewerOpen] = useState(false);
  const lightbox = useRef<HTMLDialogElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const slide = slides[index];
  const count = slides.length;
  const hasVideo = slides.some((item) => item.video);

  const move = useCallback((direction: number) => {
    setZoom(false);
    setIndex((current) => (current + direction + count) % count);
  }, [count]);

  useLayoutEffect(() => {
    const area = viewport.current;
    if (!zoom || !area) return;
    area.scrollLeft = (area.scrollWidth - area.clientWidth) / 2;
    area.scrollTop = (area.scrollHeight - area.clientHeight) / 2;
  }, [zoom]);

  useEffect(() => {
    function keyDown(e: KeyboardEvent) {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || e.defaultPrevented) return;
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      if (e.target instanceof HTMLVideoElement) return;
      if (document.querySelector(".nav.is-open")) return;
      e.preventDefault();
      move(e.key === "ArrowRight" ? 1 : -1);
    }
    window.addEventListener("keydown", keyDown);
    return () => window.removeEventListener("keydown", keyDown);
  }, [move]);

  function onTouchStart(event: TouchEvent) {
    const touch = event.touches[0];
    start.current = event.touches.length === 1 && !zoom ? {x: touch.clientX, y: touch.clientY} : null;
  }

  function onTouchEnd(event: TouchEvent) {
    if (!start.current) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - start.current.x;
    const dy = touch.clientY - start.current.y;
    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.25) move(dx < 0 ? 1 : -1);
    start.current = null;
  }

  const swipe = { onTouchStart, onTouchEnd, onTouchCancel: () => { start.current = null; } };

  function controls() {
    return (
      <div className="gallery-controls">
        <button type="button" className="circle" aria-label={hasVideo ? t("Предыдущий слайд", "Previous slide") : t("Предыдущий скриншот", "Previous screenshot")} onClick={() => move(-1)}><ChevronLeft /></button>
        <div className="gallery-dots">
          {slides.map((item, i) => (
            <button type="button" key={item.video ?? item.src} aria-label={hasVideo ? item.alt : t("Скриншот ", "Screenshot ") + (i + 1)}
              aria-pressed={index === i} onClick={() => { setZoom(false); setIndex(i); }} />
          ))}
        </div>
        <span className="sr-only" aria-live="polite" aria-atomic="true">{index + 1} {t("из", "of")} {count}. {slide.alt}</span>
        <button type="button" className="circle" aria-label={hasVideo ? t("Следующий слайд", "Next slide") : t("Следующий скриншот", "Next screenshot")} onClick={() => move(1)}><ChevronRight /></button>
      </div>
    );
  }

  return (
    <div className="gallery" role="region" aria-roledescription={t("карусель", "carousel")} aria-label={(hasVideo ? t("Видео и скриншоты · ", "Video and screenshots · ") : t("Скриншоты ", "Screenshots of ")) + name}>
      <div className="gallery-surface">
        <button className={slide.video ? "current-slide video-preview" : "current-slide"} aria-label={slide.video ? t("Воспроизвести видео", "Play video") : t("Развернуть скриншот", "Expand screenshot")} type="button"
          onClick={() => { lightbox.current?.showModal(); setViewerOpen(true); }} {...swipe}>
          <span className="slide-image" key={slide.video ?? slide.src}>
            <Image fill src={assetPath(slide.src)} alt={slide.alt} draggable={false} loading="eager" />
          </span>
          {slide.video ? <span className="video-play"><Play size={25} fill="currentColor" /></span> : <span className="expand"><Maximize2 size={17} /></span>}
        </button>
        {controls()}
      </div>
      <dialog ref={lightbox} aria-label={t("Просмотр · ", "Media viewer · ") + name} onClose={() => { setViewerOpen(false); setZoom(false); }}>
        <div className="viewer">
          <div className="viewer-top">
            <span>{index + 1} / {count}</span>
            {!slide.video && <button className="circle" type="button" onClick={() => setZoom(!zoom)} aria-label={zoom ? t("Уменьшить", "Zoom out") : t("Увеличить", "Zoom in")}>
              {zoom ? <ZoomOut /> : <ZoomIn />}
            </button>}
            <button className="circle" type="button" aria-label={t("Закрыть просмотр", "Close viewer")} onClick={() => lightbox.current?.close()}><X /></button>
          </div>
          <div ref={viewport} key={slide.video ?? slide.src} className={zoom ? "viewer-scroll zoom" : "viewer-scroll"} {...(slide.video ? {} : swipe)}>
            {slide.video ? viewerOpen && (
              <video className="viewer-video" src={assetPath(slide.video)} poster={assetPath(slide.src)}
                aria-label={slide.alt} controls autoPlay playsInline />
            ) : <button className="viewer-image" type="button" onClick={() => setZoom(!zoom)} aria-label={zoom ? t("По размеру экрана", "Fit to screen") : t("Рассмотреть детали", "View details")}>
              <Image fill src={assetPath(slide.src)} alt={slide.alt} draggable={false} />
            </button>}
          </div>
          {controls()}
        </div>
      </dialog>
    </div>
  );
}
