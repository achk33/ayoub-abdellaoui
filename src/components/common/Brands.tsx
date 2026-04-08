export default function Brands({
  parentClass = "our-supported-company-area tmp-section-gapTop",
}) {
  const languages = ["Python", "Java", "JavaScript", "C"];

  return (
    <div className={parentClass} id="clients">
      <div className="container">
        <div className="section-head mb--50">
          <div className="section-sub-title center-title tmp-scroll-trigger tmp-fade-in animation-order-1">
            <span className="subtitle">Programming Languages</span>
          </div>
        </div>
        <div className="row justify-content-center">
          {languages.map((language, index) => (
            <div className="col-xl-3 col-lg-3 col-md-3 col-sm-6" key={language}>
              <div
                className={`support-company-logo tmp-scroll-trigger tmp-fade-in animation-order-${index + 1}`}
              >
                <h5 className="mb-0 text-center">{language}</h5>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
