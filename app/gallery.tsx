"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";

const photos = [
  { src: "/images/slide-02.jpg", alt: "BTM 빌딩 전면과 주변 거리" },
  { src: "/images/slide-03.jpg", alt: "BTM 빌딩 전체 전경" },
  { src: "/images/slide-04.jpg", alt: "BTM 빌딩 측면 외관" },
  { src: "/images/slide-05.jpg", alt: "BTM 빌딩 후면 외관" },
  { src: "/images/slide-06.jpg", alt: "BTM 빌딩과 주변 도로" },
  { src: "/images/slide-01.jpg", alt: "BTM 빌딩 입점 안내판과 외관" },
];

export default function Gallery() {
  const [index, setIndex] = useState(0);
  const viewer = useRef<HTMLDialogElement>(null);
  const photo = photos[index];

  function move(delta: number) {
    setIndex((current) => (current + delta + photos.length) % photos.length);
  }

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const timer = window.setInterval(() => {
      if (!reduced.matches && !document.hidden) move(1);
    }, 3000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const nextPhoto = new window.Image();
    nextPhoto.src = photos[(index + 1) % photos.length].src;
  }, [index]);

  function arrows(expanded: boolean) {
    return ([-1, 1] as const).map((delta) => (
      <button
        type="button"
        key={delta}
        className={
          expanded
            ? "lightbox-arrow " +
              (delta === -1 ? "lightbox-prev" : "lightbox-next")
            : "hero-slider-arrow"
        }
        aria-label={delta === -1 ? "이전 사진" : "다음 사진"}
        onClick={() => move(delta)}
      >
        {delta === -1 ? "‹" : "›"}
      </button>
    ));
  }

  return (
    <>
      <link
        rel="preload"
        as="image"
        href={photos[0].src}
        fetchPriority="high"
      />
      <button
        type="button"
        className="hero-image hero-photo-trigger"
        style={{ "--slide-image": 'url("' + photo.src + '")' } as CSSProperties}
        aria-label={photo.alt + " 크게 보기"}
        aria-haspopup="dialog"
        onClick={() => viewer.current?.showModal()}
      />
      <div
        className="hero-slider-controls"
        role="group"
        aria-label="건물 사진 슬라이더"
      >
        {arrows(false)}
      </div>
      <div className="hero-slider-dots" role="group" aria-label="사진 선택">
        {photos.map(({ src }, i) => (
          <button
            type="button"
            key={src}
            className={"hero-slider-dot" + (i === index ? " is-active" : "")}
            aria-label={i + 1 + "번 사진 보기"}
            aria-current={i === index || undefined}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
      <dialog
        ref={viewer}
        className="image-lightbox"
        aria-label="BTM 빌딩 사진 확대 보기"
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") move(-1);
          if (e.key === "ArrowRight") move(1);
        }}
      >
        <button
          type="button"
          className="lightbox-close"
          aria-label="사진 확대 보기 닫기"
          onClick={() => viewer.current?.close()}
        >
          ×
        </button>
        {arrows(true)}
        <Image
          unoptimized
          className="lightbox-image"
          src={photo.src}
          alt={photo.alt}
          width={3000}
          height={4000}
        />
        <p className="lightbox-caption">
          BTM BUILDING · {index + 1} / {photos.length} · 클릭하거나 Esc 키를
          눌러 닫기
        </p>
      </dialog>
    </>
  );
}
