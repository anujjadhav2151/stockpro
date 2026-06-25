import React from "react";
import smallcaseLogo from '../../assets/smallcaseLogo.png';
import streakLogo from '../../assets/streakLogo.png';
import sensibullLogo from '../../assets/sensibullLogo.svg';
import zerodhaFundhouse from '../../assets/zerodhaFundhouse.png';
import tijori from '../../assets/tijori.svg';
import dittoLogo from '../../assets/dittoLogo.png';

const Universe = () => {
  return (
    <>
      <div className="container mt-5">
        <div className="row text-center">
          <h1>The Zerodha Universe</h1>
          <p>
            Extend your trading and investment experience even further with our
            partner platforms
          </p>

          <div className="col-4 p-3 mt-5">
            <img src={smallcaseLogo} />
            <p className="text-small text-muted" style={{ fontSize: "0.7em" }}>
              Thematic investment platform
            </p>
          </div>
          <div className="col-4 p-3 mt-5">
            <img src={streakLogo} style={{ width: "40%" }} />
            <p className="text-small text-muted" style={{ fontSize: "0.7em" }}>
              Algo & strategy platform
            </p>
          </div>
          <div className="col-4 p-3 mt-5">
            <img src={sensibullLogo} style={{ width: "40%" }} />
            <p className="text-small text-muted" style={{ fontSize: "0.7em" }}>
              Options trading platform
            </p>
          </div>
          <div className="col-4 p-3 mt-5">
            <img src={zerodhaFundhouse} style={{ width: "40%" }} />
            <p className="text-small text-muted" style={{ fontSize: "0.7em" }}>
              Asset management
            </p>
          </div>
          <div className="col-4 p-3 mt-5">
            <img src={tijori} style={{ width: "40%" }} />
            <p className="text-small text-muted" style={{ fontSize: "0.7em" }}>
              Fundamental research platform
            </p>
          </div>
          <div className="col-4 p-3 mt-5">
            <img src={dittoLogo} style={{ width: "40%" }} />
            <p className="text-small text-muted" style={{ fontSize: "0.7em" }}>
              Insurance
            </p>
          </div>
          <button
            className="p-2 btn btn-primary fs-5 mb-5"
            style={{ width: "20%", margin: "0 auto" }}
          >
            Signup Now
          </button>
        </div>
      </div>
    </>
  );
};

export default Universe;
