import { useEffect, useState } from 'react'
import { ProductArticle } from '../component/article/ProductArticle'
// import { Navigate } from 'react-router-dom'
import { useFetch } from '../hook/ProductData';
import { useLoading } from '../hook/useLoading';
import { LoadingBox } from '../component/LoadingBox';
import { Navigate, NavLink, useNavigate } from 'react-router-dom';
import { productApi } from '../api/products.';
// import { AiOutlineLoading } from "react-icons/ai";


export const Store = () => {
  const product = useFetch(1, 9);
  // console.log(product);

  // let [cart, setCart] = useState([new Set()]);
  // let [cart, setCart] = useState([]);
  let [cart, setCart] = useState([]);
  // let [item, setItem] = useState([]);
  const navigate = useNavigate();
  // console.log(item);

  const catagoryArr = [
    { id: 1, title: "Book", img: "images/sermonmain.jpg" },
    { id: 2, title: "Music", img: "images/sermonmain.jpg" },
    { id: 3, title: "Poster", img: "images/sermonmain.jpg" },
  ]
  const storeArr = [
    { id: 1, title: "Hello", img: "images/picsermon.jpg", price: "$12.00" },
    { id: 2, title: "Hello", img: "images/picsermon.jpg", price: "$12.00" },
    { id: 3, title: "Hello", img: "images/picsermon.jpg", price: "$12.00" }
  ];
  // let quantity = 1;
  const addToCart = (name, id) => {
    let quantity = 1;
    // console.log(id);
    // console.log(name.toLowerCase().replace(" ", "-"));
    // navigate(`/product/${name}/?add-to-cart=331`)
    // cart.map(val => {
    //   if (val.id == id) {
    //     alert("Id is Equal");
    //   }
    // })
    // if(cart == null){
    cart.push({ id: id, quant: quantity });
    localStorage.setItem("product", JSON.stringify(cart));
    // let item = localStorage.getItem("product");
    // item.map?.(val=>{
    //   if(val.id === id){
    //     alert("Value is Equal");
    //   }else{
    //     alert("Value is Not");
    //   }
    // })
    // console.log('true');
    // }else{
    //   cart.map(val=>{
    // console.log('false');

    //     // console.log(val.id);
    //   })
    // }
    navigate(`/product/${name.toLowerCase().replace(" ", "-")}/?add-to-cart=${id}`);

    // let itemID = event.target.parentElement.parentElement.dataset.id;
    // let postItem = cart.filter(elem => elem.id === itemID);
    // console.log(postItem);
    // if()


    // let post = product.findIndex((val=> val.id === itemID));
    // const isLargeNumber = (element) => element > 13;
    // const iEqdualCond = (element) => element.id === id;
    // const isLargeNumber = (element) => element.id == itemID;
    // console.log(post);
    // console.log(product.findIndex(isLargeNumber));

    // let positionThisProductInCart = cart.findIndex(val => val.id === itemID);
    // let positionThisProductInCart = cart.findIndex(val => val.id == itemID);
    // let positionThisProductInCart = cart.findIndex(val => val.id < itemID);
    // let positionThisProductInCart = cart.findIndex(val => val.id > itemID);
    // console.log(positionThisProductInCart);
    // console.log(itemID);


    // if (positionThisProductInCart < 0) {
    //   cart.push({ id, quantity });
    //   localStorage.setItem("product", JSON.stringify(cart));
    //   // console.log('true');
    //   console.log(cart[positionThisProductInCart]);
    // } else {

    //   // console.log('false');
    // }



    //   localStorage.setItem("product", JS

    // console.log(positionThisProductInCart);
    // if (positionThisProductInCart < 0) {
    //   cart.push({ id, quantity });
    //   localStorage.setItem("product", JSON.stringify(cart));
    // }
    // // else if(cart < 0){
    // else if(positionThisProductInCart < 0){
    //   cart[{
    //     id: itemID, quantity: quantity
    //   }]
    // }else{
    //   // console.log(cart[positionThisProductInCart].quantity);
    // cart[positionThisProductInCart].quantity = cart[positionThisProductInCart] + 1;
    // }


    // cart.push({id, quantity});
    // localStorage.setItem("product", JSON.stringify(cart));
    // console.log(positionThisProductInCart);
    // navigate(`/product/${name}/?add-to-cart=${id}`)
    // navigate(`/product/${name}/${id}`)
    // navigate(`/product/${name.toLoweCase()}/canno`)
    // let quantity = 1;
    // let itemID = event.target.parentElement.parentElement.dataset.id;
    // let positionThisProductInCart = cart.findIndex(val => val.id == itemID);
    // console.log(positionThisProductInCart);
    // if (positionThisProductInCart < 0) {
    // cart.push({
    //   id: itemID, quantity: quantity
    // });
    // console.log(cart);

    // localStorage.setItem('product', JSON.stringify(cart));
    // }
    // console.log(cart);

    // localStorage.setItem('product', JSON.stringify(cart));
    // window.location.href = '/detail';


    // localStorage.setItem('product', JSON.stringify(cart));


    // else if( positionThisProductInCart < 0){
    //   cart[{
    //     id: itemID, quantity: quantity
    //   }]
    // }else{
    //   // console.log(cart[positionThisProductInCart].quantity);
    // cart[positionThisProductInCart].quantity = cart[positionThisProductInCart] + 1;
    // }
    // navigate('/detail')
    // console.log(cart[positionThisProductInCart].quantity);
    // return <Navigate to='/detail'/>
  }



  useEffect(() => {
    if (localStorage.getItem("product")) {
      setCart(JSON.parse(localStorage.getItem('product')));
      // setCart( JSON.parse(localStorage.getItem('product')));
      // cart = JSON.parse(localStorage.getItem('product')); //right work
      // setCart(JSON.parse(localStorage.getItem('product')));
      // if (cart.length > 0) {
      // setItem(product.filter(prod => prod.id == cartItem.id));
      // item = cart.map(cartItem => product.filter(prod => prod.id == cartItem.id));
      // setItem(cart.map(cartItem => product.filter(prod => prod.id == cartItem.id)));
      // }
    }
  }, [product]);
  // }, []);
  // });
  // console.log(item);
  const removeItem = (event) => {
    let itemId = event.target.parentElement.parentElement.parentElement.dataset.id;
    document.querySelector('.productpopular').style.backgroundColor = 'rgba(0,0,0,0.8)';
    // document.querySelector('.productpopular').style.color = 'white';
    document.getElementById('loadingBox').classList.add("loading");
    if (localStorage.getItem('product')) {
      const prodItems = JSON.parse(localStorage.getItem('product'));
      console.log(prodItems);
      // localStorage.clear();
      // localStorage.removeItem('')
    }
    // document.getElementById('loadingBox').style.color
    // console.log(itemId);
    // let items = product.filter(val => val.id == itemId);
    // let newProd = document.selector('.productpopular');
    // newProd.classList.add('light-black');
    // let newElem =  document.createElement('i');
    // newElem.classList.add('fa-solid fa-spinner-third');
    // newProd.appendChild(newElem);
    {/* <button><i className=""></i></button> */ }
    // localStorage.removeItem('product');
  }
  const loading = useLoading();

  return (
    loading ? <section className="product-content my-5">
      <div className="main-forumbox">
        <div className="genralbox">
          <div className="home-staff-link">
            <ul>
              <li><a href="#">Home</a></li>
              <i className="fa-sharp fa-solid fa-chevron-right"></i>
              <li><a href="#">Minitries Store</a></li>
            </ul>
            <h3> Mount Olive Minitries Store</h3>
          </div>
          <div className="sorting-filter my-2">
            <div className="fiter-title">
              <p>Showing 10–18 of 23 results</p>
            </div>
            <div className="sorting-box">
              <select className=''>
                <option value="">Defaults Sorting</option>
                <option value="">Canno</option>
                <option value="">Canno</option>
                <option value="">Canno</option>
                <option value="">Canno</option>
              </select>
            </div>
          </div>
          <div className="mount-catagory">
            {catagoryArr.map(val => <div key={val.id} className="cards">
              <div className="img-product">
                <img src={val.img} alt="" />
              </div>
              <h2 className='mb-0 text-center py-3'>{val.title}</h2>
            </div>)}
          </div>
          <hr className='mb-4 mt-0' />
          <div className="mount-prductss">
            {/* {prductsArr.map(val => <ProductArticle key={val.id} title={val.title} img={val.img} price={val.price} cls='price-sm' arrCart={cart} />)} */}
            <div className="row">
              {/* {product.map((val, ind) => ind < 9 ? */}
              {product.map(val => <ProductArticle key={val.id} title={val.title} img={"/images/" + val.image} price={val.price} cls='price-sm' arrCart={cart} onaddToCart={() => addToCart(val.name, val.id)} position={val.id} />)}
              {/* {productApi.map(val => <ProductArticle key={val.id} title={val.title} img={"/images/" + val.image} price={val.price} cls='price-sm' arrCart={cart} onaddToCart={() => addToCart(val.name, val.id)} position={val.id} /> )} */}
            </div>

          </div>
        </div>
        <div className="sidebar-wrapper-outer">
          <div className="widget-area-right">
            <div className="userdash bg-light">
              <div className="user d-flex">
                <figure className="img-box mb-0">
                  <img src="/images/default_placeholder.png" alt="" />
                </figure>
                <div className="ps-3">
                  <p className="mb-0">Welcome</p>
                  <h3 className="mb-0 fs-4">Guest</h3>
                </div>
              </div>
              <div className="btnuser my-3">
                <a href="#">Login</a>
                <span className="left-line"></span>
                <a href="#">Register</a>
              </div>
              <hr />
              <p className="log-para">You are logged out.</p>
            </div>
            {/* <div className="guest-formss"> */}
            <div className="guest-formsss sidebar-produt">
              {/* <p className="py-2 my-4 text-dark price-heading">Price Filter</p>
                <div className="filter-prices">
                  <div className="filter-line"></div>
                  <button type="submit" className="btn-mail-box w-100">Filter</button>
                  <p className='text-center py-4 fw-bold mb-0'>Price: $0 __ $40</p>
                </div> */}
              <div className="price-filbox my-3">
                <p className="py-2 my-4 text-dark price-heading text-uppercase">Price Filter</p>

                {/* <h3 className='fs-5 text-uppercase'>Price Filter</h3> */}
                <div className="filbox">
                  <span className='cur-left'></span>
                  <span className='cur-right'></span>
                </div>
                <button className='btn-cart position-static w-100 fs-6'>Filter</button>
                <p className='text-center mt-3'>Price: $0 — $40</p>
                {/* <button className='btn-cart'><i className="fa-solid fa-cart-shopping"></i> Add to Cart</button> */}
                {/* <button className="btn btn-dark w-100 text-uppercase fs-5">Filter</button> */}
              </div>
              <p className="py-2 my-4 text-dark price-heading">Shopping Carts</p>
              <div className="shopping-cart">
                {cart.length > 0 ? <>
                  {cart.map(val => {
                    <ul style={{ borderBottom: "1px solid #ccc" }} className='productpopular' data-id={val.id}>
                      <div className="uri-popular w-75">
                        <h4 className="text-dark">{val.name}</h4>
                        <p className='mb-0 py-1 fst-italic'>{val.quantiy} <span style={{ fontSize: '12px' }}>x</span> {val.price}.00</p>
                      </div>
                      <div className='pop-info w-25 position-relative'>
                        <a href='#'><img src={val.image} alt="" /></a>
                        <button className="btn-product-cross" onClick={removeItem}> <i className="fa-solid fa-xmark"></i></button>
                      </div>
                      <span id='loadingBox'></span>
                    </ul>
                    {/* console.log(val); */ }
                    {/* let items = [...val]; */ }
                    {/* return cart.map(val => <ul style={{ borderBottom: "1px solid #ccc" }} className='productpopular' data-id={val.id}>
                        <div className="uri-popular w-75">
                          <h4 className="text-dark">{val.name}</h4>
                          <p className='mb-0 py-1 fst-italic'>{val.quantiy} <span style={{ fontSize: '12px' }}>x</span> {val.price}.00</p>
                        </div>
                        <div className='pop-info w-25 position-relative'>
                          <a href='#'><img src={val.image} alt="" /></a>
                          <button className="btn-product-cross" onClick={removeItem}> <i className="fa-solid fa-xmark"></i></button>
                        </div>
                        <span id='loadingBox'></span>
                      </ul>) */}
                  })}
                  {/* <ul style={{ borderBottom: "1px solid #ccc" }} className='productpopular' data-id={val.id}>
                      <div className="uri-popular w-75">
                        <h4 className="text-dark">{val.name}</h4>
                        <p className='mb-0 py-1 fst-italic'>{val.quantiy} <span style={{ fontSize: '12px' }}>x</span> {val.price}.00</p>
                      </div>
                      <div className='pop-info w-25 position-relative'>
                        <a href='#'><img src={val.image} alt="" /></a>
                        <button className="btn-product-cross" onClick={removeItem}> <i className="fa-solid fa-xmark"></i></button>
                      </div>
                      <button className='loading'><AiOutlineLoading /></button>
                    </ul> */}
                  <p><span style={{ fontWeight: "600" }}>Subtotal: </span>$180.00</p>
                  <div className="btns-cart-goup">
                    <button type="submit" className="btn-mail-box btn-viewcart btnaddcart me-2">view cart</button>
                    <button type="submit" className="btn-mail-box btn-viewcart btnaddcart">Checkout</button>
                  </div>
                </> : <p className="text-capitalize mb-0">No products in the cart.</p>}
              </div>


              {/* <h1>Canno</h1> || <h1>Bahi</h1> */}
              <p className="py-2 my-4 text-dark price-heading">Popular Products</p>
              <div className="popul-products custom-post">
                {product.slice(0,3).map(val =>
                  <ul style={{ borderBottom: "1px solid #ccc" }} className='productpopular'>
                    <div className="uri-popular">
                      <h4 className="text-dark">{val.title}</h4>
                      <span className="entry-meta-popular">
                        <div className="rating-icon">
                          <li className="star"><i className="fa fa-star"></i></li>
                          <li className="star"><i className="fa fa-star"></i></li>
                          <li className="star"><i className="fa fa-star"></i></li>
                          <li className="star"><i className="fa fa-star"></i></li>
                          {/* <button><i className="fa-solid fa-star"></i></button>
                          <button><i className="fa-solid fa-star"></i></button>
                          <button><i className="fa-solid fa-star"></i></button>
                          <button><i className="fa-solid fa-star"></i></button> */}
                        </div>
                      </span>
                    </div>
                    <div className='pop-info'>
                      <p className='fs-6 mb-0'>$9.00</p>
                      <a href='#'><img src={val.img} alt="" /></a>
                    </div>
                  </ul>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="prev-next-btns mt-5">
        <button class="active">1</button>
        <button onClick={() => navigate('/shop/page/2')}>2</button>
        <button onClick={() => navigate('/shop/page/3')}>3</button>
        <button className='btn-next'><span>NEXT</span></button>
      </div>
    </section> : <LoadingBox />
  )
}
//  {/* <div className="mount-store-container">
//         <div className="mount-store">
//           <div className="mount-prducts">
//             <div className="cards">
//             <div className="img-product">
//             <img src="images/" alt="" />

//             </div>

//             </div>
//           </div>
//         </div>
//       </div> */}
//     // </>
