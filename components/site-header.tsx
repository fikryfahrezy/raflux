import Image from "next/image";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <div className="site-header__brand">
          <Image src="/raflux-logo.png" alt="Raflux" width={166} height={52} priority />
          <div className="site-header__summary">Base raffle marketplace clone</div>
        </div>
        <div className="site-header__actions">
          <a className="pill" href="#listings">
            <span className="status-dot" aria-hidden="true" />
            Live listings
          </a>
          <a className="button-primary" href="#hero">
            Get Started
          </a>
        </div>
      </div>
    </header>
  );
}
