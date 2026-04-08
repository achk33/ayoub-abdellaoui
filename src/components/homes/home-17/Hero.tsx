import TyperComponent from "@/components/common/TyperComponent";

export default function Hero() {
  return (
    <div className="banner-right-thumbnail-area tmp-section-gap" id="home">
      <div className="container">
        <div className="row align-items-center pt--50">
          <div className="col-lg-7">
            <div className="banner-right-thumb-left-content">
              <span className="pre-title">Welcome to my world</span>
              <h1 className="title">
                I’m Ayoub Abdellaoui <br />A{" "}
                <span className="header-caption">
                  <span className="cd-headline clip is-full-width">
                    <TyperComponent
                      strings={[
                        "AI Engineer",
                        "Machine Learning Engineer",
                        "Computer Vision Engineer",
                        "Backend Engineer",
                      ]}
                    />
                  </span>
                </span>
              </h1>
              <p className="disc">
                AI engineer focused on computer vision, machine learning, and
                production-ready software that delivers measurable outcomes.
              </p>
              <div className="find-me-on">
                <h2 className="find-me-on-title">Find me on</h2>
                <div className="social-link banner">
                  <a href="#">
                    <i className="fa-brands fa-instagram" />
                  </a>
                  <a href="https://linkedin.com/in/ayoub-abdellaoui-ai"> <i className="fa-brands fa-linkedin-in" />
                  </a>
                  <a href="#">
                    <i className="fa-brands fa-twitter" />
                  </a>
                  <a href="https://github.com/ayoub-abdellaoui-ai"> <i className="fa-brands fa-github" />
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-5">
            <div className="">
              <div className="thumbnail-right-inner-main-image tmponhover">
                <img
                  alt=""
                  src="/assets/images/banner/instructor.png"
                  width={700}
                  height={933}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


