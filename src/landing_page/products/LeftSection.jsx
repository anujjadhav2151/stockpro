import React from "react";
import googlePlayBadge from '../../assets/googlePlayBadge.svg'
import appstoreBadge from '../../assets/appstoreBadge.svg'
import { Link } from "react-router-dom";

const LeftSection = ({
  imageURL,
  productName,
  productDesription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore}
) => {
  return (
    <>
      <div className="container mt-5">
        <div className="row">
          <div className="col-6">
            <img src={imageURL} />
          </div>
          <div className="col-6 p-5 mt-5">
            <h1>{productName}</h1>
            <p>{productDesription}</p>
            <div>
              <Link to={tryDemo} style={{ textDecoration: "none" }}>Try Demo <i class="fa fa-long-arrow-right" aria-hidden="true"></i></Link>

              <Link to={learnMore} style={{ marginLeft: "50px", textDecoration: "none" }}>
                Learn More <i class="fa fa-long-arrow-right" aria-hidden="true"></i>
              </Link>

            </div>
            <div className="mt-3">
              <Link to={googlePlay}>
                <img src={googlePlayBadge} />
              </Link>
              <Link to={appStore}>
                <img
                  src={appstoreBadge}
                  style={{ marginLeft: "50px" }}
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default LeftSection;
