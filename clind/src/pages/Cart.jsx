import React from 'react'

export const Cart = () => {
  return (
    <section className="product-content w-50 my-5">
      <div className="home-staff-link">
        <ul>
          <li><a href="#">Home</a></li>
          <i className="fa-sharp fa-solid fa-chevron-right"></i>
          <li><a href="#">Cart</a></li>

        </ul>
        <h3 className='text-center w-100 border-0'>Cart</h3>
      </div>
      <div className="cart-content">
        <div id="cart" aria-labelledby="ui-id-1" role="tabpanel" aria-hidden="false"
          className="ui-tabs-panels ui-corner-bottom ui-wiget-content ">
          <div className="">
            <table className="schedule-group">
              <thead>
                <tr>
                  <td></td>
                  <td>Images</td>
                  <td>Product</td>
                  <td>Price</td>
                  <td>Quantity</td>
                  <td>Subtotal</td>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <button className="btn-product-cross position-static"><i className="fa-solid fa-xmark"></i></button>
                  </td>
                  <td><a href="/detail"><img src="images\picsermon.jpg" alt="" width="50" /></a></td>
                  <td>Patient Ninja</td>
                  <td>$35.00</td>
                  <td>
                    <div className="quant-box">
                      <p className="quantity-para mb-0">1</p>
                      <div className='quant-btns'>
                        <button><i className="fa-solid fa-caret-up"></i></button>
                        <button><i className="fa-solid fa-caret-down"></i></button>
                      </div>
                    </div>
                  </td>

                  <td>$65.00</td>
                </tr>
                <tr>
                  <td><button className="btn-product-cross position-static"><i className="fa-solid fa-xmark"></i></button></td>
                  <td>8:00</td>
                  <td>8:00</td>
                  <td>8:00</td>
                  <td>8:00</td>
                  <td>8:00</td>
                </tr>
                <tr>
                  <td>
                    <button className="btn-product-cross position-static"><i className="fa-solid fa-xmark"></i></button>
                  </td>

                  <td>8:00</td>
                  <td>8:00</td>
                  <td>8:00</td>
                  <td>8:00</td>
                  <td>8:00</td>
                </tr>
                <tr>
                  <td> <button className="btn-product-cross position-static"><i className="fa-solid fa-xmark"></i></button></td>
                  <td>8:00</td>
                  <td>8:00</td>
                  <td>8:00</td>
                  <td>8:00</td>
                  <td>8:00</td>
                </tr>
                <tr>
                  <td> <button className="btn-product-cross position-static"><i className="fa-solid fa-xmark"></i></button></td>
                  <td>8:00</td>
                  <td>8:00</td>
                  <td>8:00</td>
                  <td>8:00</td>
                  <td>8:00</td>
                </tr>


              </tbody>
            </table>
            <div className="coupon-content">

              
            </div>

          </div>
        </div>
      </div>

    </section>
  )
}
