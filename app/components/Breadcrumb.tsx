export default function Breadcrumb({
  title,
  current,
}: {
  title: string;
  current: string;
}) {
  return (
    <div className="breadcrumb-section mb-130">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-xl-8 col-lg-9">
            <div className="banner-content">
              <h1>{title}</h1>
              <ul className="breadcrumb-list">
                <li>
                  <a href="/">Home</a>
                </li>
                <li>
                  <svg width="25" height="6" viewBox="0 0 25 6" xmlns="http://www.w3.org/2000/svg">
                    <path d="M5 2.5L0 0.113249V5.88675L5 3.5V2.5ZM20 3.5L25 5.88675V0.113249L20 2.5V3.5ZM4.5 3.5H20.5V2.5H4.5V3.5Z" />
                  </svg>
                  {current}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
