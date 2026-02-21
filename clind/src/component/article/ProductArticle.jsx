import React from 'react'
import { Navigate, NavLink, useNavigate } from 'react-router-dom'

export const ProductArticle = ({ title, img, price, cls, arrCart, onaddToCart, position }) => {
    // console.log(position);
    // console.log(price);
    const navigate = useNavigate();
    const detailProd = () => {
        navigate(`/product/${title.toLowerCase().replace(" ", "-")}`);

        // navigate(`/product/${title.toLowerCase().replaceAll(" ", "-")}`);
        // localStorage.setItem("prodId", position);
        // localStorage.setItem("prodId", JSON.stringify(position));
        // navigate(`/product/${title}`)
        // if (arrCart != null) {
        //     localStorage.setItem('product', JSON.stringify(arrCart));
        //     // navigate('/detail');
        // }
    }
    // detailProd();
    const addToCart = (event) => {
        // let itemID = event.target.parentElement.parentElement.dataset;
        // let itemID = event.target.parentElement.parentElement.dataset.id;
        // console.log(itemID);
    }
    // let prodname = "canno"
    return <div className="col-4">
        <div className="cards" data-id={position}>
            {/* <div className="img-product" onClick={()=>  navigate(`/product/${title}`)}> */}
            {/* <div className="img-product" onClick={detailProd}> */}
            <div className="img-product">
                {/* <div className="img-product" onClick={onaddToCart}> */}
                <img src={img} alt="" onClick={detailProd} />
                {/* <img src={img} alt="" /> */}
                {/* <button className='btn-cart' onClick={onaddToCart}><i class="fa-solid fa-cart-shopping"></i> Add to Cart</button> */}
                <button className='btn-cart' onClick={onaddToCart}><i className="fa-solid fa-cart-shopping"></i> Add to Cart</button>
            </div>
            <div className="product-info">
                <div className="py-3">
                    <h2 className='' onClick={detailProd}>{title}</h2>
                    {/* <p className={'border-price ' + cls}>${price}.00</p> */}
                    {/* <p className={'border-price ' + cls}>${price}.00</p> */}
                    <p className={'border-price ' + cls}>{price}.00</p>
                </div>
                <ul className="rating-icon ps-0">
                    <li className="star"><i className="fa fa-star"></i></li>
                    <li className="star"><i className="fa fa-star"></i></li>
                    <li className="star"><i className="fa fa-star"></i></li>
                    <li className="star"><i className="fa fa-star"></i></li>
                    <li className="star"><i className="fa fa-star"></i></li>
                </ul>
                {/* <div className="rating-icon">
                    <button><i class="fa-solid fa-star"></i></button>
                    <button><i class="fa-solid fa-star"></i></button>
                    <button><i class="fa-solid fa-star"></i></button>
                    <button><i class="fa-solid fa-star"></i></button>
                </div> */}
            </div>
        </div>
    </div>
}