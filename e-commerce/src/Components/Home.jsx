import React from 'react'

const Home = () => {
  return (
    <>
      <div className="container">
        <div className="col-12 row">
          <div className="col-12 md:col-6 d-flex flex-column justify-content-center">
            <div>New Collection 2025</div>
            <h1>
              Discover Stylish Fashion For Every Season
            </h1>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo. Vestibulum ante ipsum primis in faucibus.</p>
            <div className="col-12 row">
              <button className='col-6 btn-solid theme-primary'>Shop Now</button>
              <button className='col-6 btn-outline theme-primary'>View Collection</button>
            </div>
          </div>
          <div className="col-12 md:col-6">
            <img className='img-fluid' src='https://bootstrapmade.com/content/demo/eStore/assets/img/product/product-f-9.webp' />
          </div>
        </div>
      </div>
    </>
  )
}

export default Home