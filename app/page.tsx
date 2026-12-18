import Image from "next/image";
import Gallery from "./gallery";
import { building, floors } from "./building";

function Logo() {
  return (
    <span className="btm-logo" aria-label="BTM Building">
      <svg className="btm-logo-mark" viewBox="0 0 48 48" aria-hidden="true">
        <rect
          x="1"
          y="1"
          width="46"
          height="46"
          rx="2"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
        ></rect>
        <path
          d="M8 39V18l7-5v26M20 39V8l8-5v36M33 39V21l7-6v24M6 42h36"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        ></path>
      </svg>
      <span className="btm-logo-type">
        <strong>BTM</strong>
        <small>BUILDING</small>
      </span>
    </span>
  );
}

function Header() {
  return (
    <header className="topbar">
      <a className="brand" href="#home" aria-label="BTM 빌딩 홈">
        <Logo />
      </a>
      <nav aria-label="주요 메뉴">
        <a href="#about">빌딩 소개</a>
        <a href="#directory">층별 안내</a>
        <a href="#location">위치 및 문의</a>
      </nav>
      <a className="contact-link" href={building.telephone}>
        <span>임대·방문 문의</span>
        <b>↗</b>
      </a>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <Gallery />
      <div className="hero-shade"></div>
      <div className="hero-content">
        <p className="eyebrow light">
          <span className="eyebrow-mark"></span> BTM BUILDING · DONGNAE
        </p>
        <h1>
          도시의 가능성이
          <br />
          <em>모이는 곳.</em>
        </h1>
        <p className="hero-copy">
          배움과 일, 일상의 새로운 장면이 이어지는
          <br className="desktop-break" /> 부산 동래의 복합 공간, BTM
          빌딩입니다.
        </p>
        <a className="hero-button" href="#directory">
          공간 둘러보기 <span>↓</span>
        </a>
      </div>
      <div className="hero-stamp" aria-hidden="true">
        <span>BTM</span>
        <small>
          BUILDING
          <br />
          BUSAN · KOREA
        </small>
      </div>
      <div className="hero-note">
        <span>BUSAN · DONGNAE-GU</span>
        <span>8 FLOORS OF EVERYDAY</span>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="intro section" id="about">
      <div className="intro-label">
        <span className="eyebrow">01 / THE BUILDING</span>
      </div>
      <div className="intro-main">
        <p className="eyebrow accent">A PLACE FOR WHAT&#x27;S NEXT</p>
        <h2>
          매일의 목적에 맞는 공간,
          <br />
          <em>더 가까운 일상의 중심.</em>
        </h2>
        <p className="body-copy">
          BTM 빌딩은 교육, 건강, 뷰티와 비즈니스가 한곳에 모인 8층 규모의 복합
          공간입니다. 필요한 순간에 편하게 찾고, 오래 머물 수 있는 공간을
          만들어갑니다.
        </p>
        <a className="text-link" href="#location">
          건물 위치 확인하기 <span>↗</span>
        </a>
      </div>
      <div className="intro-stat">
        <strong>08</strong>
        <span>
          FLOORS
          <br />
          IN DONGNAE
        </span>
      </div>
    </section>
  );
}

function Directory() {
  return (
    <section className="directory section" id="directory">
      <div className="directory-head">
        <div>
          <p className="eyebrow accent">02 / FIND YOUR PLACE</p>
          <h2>
            층별 안내<span className="heading-period">.</span>
          </h2>
        </div>
        <p>
          필요한 공간을 층별로 확인해 보세요.
          <br />
          입점 현황에 따라 구성은 달라질 수 있습니다.
        </p>
      </div>
      <figure className="directory-showcase">
        <Image
          unoptimized
          alt="부산 동래 BTM 빌딩 전경과 8층 복합공간 소개"
          width={1600}
          height={640}
          src="/images/btm-representative.svg"
        />
      </figure>
      <div className="floor-list">
        {floors.map((floor) => (
          <article className="floor-row" key={floor.number}>
            <Image
              unoptimized
              className="floor-image"
              src={floor.image}
              alt={floor.alt}
              width={640}
              height={360}
            />
            <span className="floor-credit">{floor.credit}</span>
            <span className="floor-top">
              <span className="floor-number">
                {floor.number}
                <small>F</small>
              </span>
              <span className="floor-kind">{floor.category}</span>
            </span>
            <span className="floor-name">{floor.name}</span>
            <span className="floor-bottom">
              <span className="floor-detail">{floor.detail}</span>
              <span className="floor-arrow" aria-hidden="true">
                ↗
              </span>
            </span>
          </article>
        ))}
      </div>
      <p className="directory-footnote">
        <span>*</span> 1층 입점 및 임대 문의는 아래 연락처로 문의해 주세요.
      </p>
    </section>
  );
}

function Location() {
  return (
    <section className="visit" id="location">
      <div className="visit-grid-mark" aria-hidden="true">
        BTM
      </div>
      <div className="visit-content">
        <p className="eyebrow light">
          <span className="eyebrow-mark"></span> 03 / COME BY
        </p>
        <h2>
          가까운 곳에서
          <br />
          만나보세요.
        </h2>
        <p className="visit-address">{building.address}</p>
        <a
          className="map-button"
          href={
            "https://map.naver.com/p/search/" +
            encodeURIComponent(building.address)
          }
          target="_blank"
          rel="noreferrer"
        >
          네이버 지도로 길찾기 <span>↗</span>
        </a>
      </div>
      <div className="visit-contact">
        <span className="contact-label">RENTAL &amp; GENERAL INQUIRIES</span>
        <a className="phone" href={building.telephone}>
          {building.phone} <span>↗</span>
        </a>
        <a className="email" href={"mailto:" + building.email}>
          {building.email}
        </a>
        <span className="contact-divider"></span>
        <span className="contact-small">
          문의 주시면 친절하게 안내해 드립니다.
        </span>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <a className="footer-brand" href="#home">
          <Logo />
        </a>
        <div className="footer-info">
          <p>BTM 빌딩</p>
          <p>{building.address}</p>
        </div>
        <div className="footer-right">
          <a href={building.telephone}>{building.phone}</a>
          <a href={"mailto:" + building.email}>{building.email}</a>
        </div>
      </div>
      <div className="footer-mega" aria-hidden="true">
        BTM<span>®</span>
      </div>
      <div className="footer-bottom">
        <span>© 2026 BTM BUILDING. ALL RIGHTS RESERVED.</span>
        <a href="#home">맨 위로 ↑</a>
      </div>
    </footer>
  );
}
export default function Home() {
  return (
    <>
      <div className="snowfall" aria-hidden="true">
        {Array.from({ length: 24 }, (_, i) => (
          <i key={i} />
        ))}
      </div>
      <Header />
      <main>
        <Hero />
        <About />
        <Directory />
        <Location />
      </main>
      <Footer />
    </>
  );
}
