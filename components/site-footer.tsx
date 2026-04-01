const footerStatuses = [
  "Client Network",
  "Websocket Connection",
  "Base Mainnet",
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__cluster">
          {footerStatuses.map((item) => (
            <div className="pill" key={item}>
              <span className="status-dot" aria-hidden="true" />
              <span>{item}</span>
            </div>
          ))}
        </div>
        <div className="site-footer__cluster">
          <span className="site-footer__label site-footer__label--desktop">
            Help and Support
          </span>
          <span className="site-footer__label">Clone baseline ready for extension</span>
        </div>
      </div>
    </footer>
  );
}
