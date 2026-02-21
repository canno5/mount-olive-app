import React, { useEffect, useState } from 'react'
import { ProductArticle } from '../component/article/ProductArticle'
import { reviewArr } from '../arrays/revireArr'
import { PersonReview } from '../component/PersonReview'
import { useFetch } from '../hook/ProductData'
import { useLoading } from '../hook/useLoading'
import { LoadingBox } from '../component/LoadingBox'
import { useParams, useSearchParams, useSubmit } from 'react-router-dom'
import { getReviews, review } from '../api/serverapi'

export const ProductDetails = () => {
  // let [product, setProduct] = useState([]);
  let product = useFetch();
  console.log(product);
  const { id } = useParams();
  const objRates = { rating: "", review: "", name: "", email: "" };
  const [inputRate, setInputRate] = useState(objRates);
  const [reviews, setReviews] = useState([]);
  // console.log(reviews);

  const InputEvent = (e) => {
    const { value, name } = e.target;
    // setInputRate({...inputRate, name: value});
    setInputRate({ ...inputRate, [name]: value });
  }
  // console.log(product);
  // console.log(id);
  // const param = useParams();

  //  console.log(param);
  //  const param  = useSearchParams();
  //  console.log(param);
  // console.log(id);
  // console.log(parmam);
  let [cart, setCart] = useState([]);
  // let [cart, setCart] = useState(JSON.parse(localStorage.getItem("product")));
  // setCart(JSON.parse(localStorage.getItem("product")));

  let [item, setItem] = useState([]);
  // let { productItem, setProductItem } = useState();
  // let [productItem, setProductItem] = useState([]);
  // let [obj, setObj] = useState({});
  // let [obj, setObj] = useState([]);
  let [obj, setObj] = useState({});
  // console.log(obj);
  const [quant, setQuat] = useState(1);
  const [quantity, setQuatity] = useState(1);
  // console.log(obj);

  const stars = document.querySelectorAll('.star');
  // stars.forEach(val => {
  //   val.addEventListener("mouseover", function(){
  //     val.classList.add("yellow")
  //   });
  //   val.addEventListener("mouseout", function(){
  //     val.classList.remove("yellow")
  //   });
  // });
  // console.log(stars);
  // console.log(output);
  const getReviewsProduct = async () => {
    const res = await getReviews();
    setReviews(res.data.msg);
  }
  useEffect(() => {
    getReviewsProduct();
    for (let x = 0; x < stars.length; x++) {
      // console.log(stars[x]);
      // stars[x].starValue = x + 1
      stars[x].starValue = (x + 1)
      let itemArr = ['click', 'mouseover', 'mouseout'];
      itemArr.forEach((e) => {
        stars[x].addEventListener(e, showRating)
      });
    }


    // setObj(...product.filter(val => val.name.replace(" ", "-").toLowerCase() === id));
    // if(product != null){
    setObj(...product.filter(val => val.title.replace(" ", "-").toLowerCase() === id));
    // }
    if (localStorage.getItem('product')) {
      setCart(JSON.parse(localStorage.getItem("product")));
      cart.map(curElem => {
        // let filData = product.filter(val => val.id === curElem.id);
        let filData = product.filter(val => val.id === curElem.id);
        setItem((prevData => [...prevData, filData]));
      });
    }
  }, [product]);
  function showRating(e) {
    let type = e.type;
    let startValue = this.starValue;
    if (type === "click") {
      if (startValue >= 1) {
        // setInputRate({...inputRate, rating: startValue });
        // setInputRate({...inputRate});
        setInputRate({ rating: startValue });
      }
    }
    // console.log(type);
    // console.log(startValue);
    // setInputRate({...inputRaterating, rating:startValue})
    stars.forEach((elem, ind) => {
      if (type === "click") {
        console.log(startValue);
        // console.log(ind);
        if (ind < startValue) {
          elem.classList.add('orange');
        } else {
          elem.classList.remove("orange");
        }
      } else if (type === "mouseover") {
        if (ind < startValue) {
          elem.classList.add("yellow");
        } else {
          elem.classList.remove("yellow");
        }
      } else if (type === "mouseout") {
        elem.classList.remove("yellow");
      }
    });

  }
  // console.log(reviews);
  // }, [product, productItem]);
  // let data  = product.map(prod=> curElem.id === prod.id);
  // let data  = product.map(prod=>{
  //   if(curElem.id === prod.id){
  //     item.push('1')
  //     // console.log(data);
  //   }
  // });
  // // console.log(data);
  // let filData = product.filter(val=> val.id === curElem.id);
  // let filData = product.filter(val=> setItem(val.id === curElem.id));
  // let filData = product.filter(val=> item.push(val.id === curElem.id))
  // if(item){
  // item.push()
  // console.log('true');
  // };
  // setItem(filData);
  //  item.push(filData);
  // console.log(filData);


  // console.log(...filData);
  // setItem((prev)=> [...prev, filData]);
  // let filData = product.filter(val=> setItem(prev=> [...prev, val.id === curElem.id]));
  // let filData = product.filter(val=> setItem(prev=> [...prev, val.id === curElem.id]));
  // setItem((prev)=> [prev, filData]);
  // setItem((prev)=> [prev, filData]);
  // setItem(filData);
  // item.push(filData);
  // product.filter(val=> item.push(val.id == curElem.id));
  //  console.log(filData);
  // setItem((prev)=> [...prev, filData]);
  // setItem((prev)=> {filData, [...prev]});
  // product.filter(val=> console.log(val.id === curElem.id));;
  // product.filter(val => setItem(() => {
  //   return val.id === curElem.id
  // }));
  // return setItem(filData);
  // console.log(filData);

  // const [productCont, setProductCond]  = useState(false);
  // console.log(obj);
  // console.log(cart);

  // let id = JSON.parse(localStorage.getItem("prodId"));
  // console.log(id);
  // product.filter(val=> console.log(val.id))

  // console.log(id);
  // console.log(id.replaceAll(" ", "-"));
  // useEffect(() => {
  // setObj(product.filter(val => val.id === id));
  // setObj(...product.filter(val => val.id === id));
  // setObj(...product.filter(val => console.log(val.name)));
  // }, [product]);
  // console.log(id);
  // console.log(obj);

  // console.log(obj);
  // console.log(item);
  // console.log(...item);
  // let filData = product.filter(val=> item.push(val.id === curElem.id));
  // console.log(filData);
  // item.push(filData);
  // setItem()
  // console.log(curElem);
  // product.filter(val=> setItem(val.id == curElem.id));
  // let filterData = product.filter((val => val.id === curElem.id));
  // product.filter((val => setItem(val.id === curElem.id)));
  // setItem((prev)=>{
  //   // console.log(prev);
  //   return[ ...prev, product.filter((val => val.id === curElem.id))]
  // });
  // setItem(filterData);
  // return setItem((prev)=>{
  //   return product.filter(val=> console.log(val));
  //   // console.log("Prev "+ prev);
  // });
  // setItem(filterData)
  // console.log(filterData);

  // console.log(item);
  // console.log(item);
  // const [id] = cart;
  // console.log(id);
  // console.log(cart);
  // console.log(cart.id);
  // let filterData = cart.filter(val=> val.id === cart.id);
  // console.log(filterData);
  // setItem()
  // console.log(cart);


  // setItem(cart.map(cartItems => product.filter(prod => prod.id == cartItems.id)));


  // cart.map(cartItems => setProductItem(product.filter(prod => prod.id == cartItems.id)));
  // setObj(...product.filter(val => val.name.toLowerCase() === id));

  // productItem.map(val => setObj(val));
  // setObj(...product.filter(val => val.name === id));

  // productItem.map(val=> setObj(val));
  // productItem.map(val=> setObj(val));

  // cart =JSON.parse(localStorage.getItem("product"));

  // console.log(cart);
  // console.log(obj);
  // console.log(cart);
  // console.log(obj.name);

  // useEffect(() => {
  //   productItem.map(val => setObj(val));
  // }, [productItem]);

  // console.log(obj);
  // console.log(cart);
  // console.log(item);

  // console.log(cart);
  // console.log(item);

  // useEffect(()=>{
  // item = cart.map(cartItems => product.filter(prod => prod.id == cartItems.id));
  // cart.map(cartItems => productItem = product.filter(prod => prod.id == cartItems.id));
  // for(let i=0; i<productItem.length; i++){
  //   console.log(product[i]);
  // }

  // setItem(cart.map(cartItems => product.filter(prod=> prod.id == cartItems.id)));
  // cart.map(cartItems => setProductItem(product.filter(prod=> prod.id == cartItems.id)));



  // }]);
  // console.log(productItem);
  // const obj = [...productItem];
  // console.log(obj);






  // useEffect(()=>{
  //   const getProduct = async ()=>{
  //     const res = await fetch("http://localhost:5173/src/products.json");
  //     if(res.ok){
  //       const data = await res.json();
  //       setProduct(data)
  //     }
  //   }
  //   getProduct();
  // },[]);


  // setItem(JSON.parse(localStorage.getItem('product')));
  // let cartItems = JSON.parse(localStorage.getItem('product'));
  // cartItems.map(val => console.log(val));



  const storeArr = [
    { id: 1, title: "Hello", img: "/images/picsermon.jpg", price: "$12.00" },
    { id: 2, title: "Hello", img: "/images/picsermon.jpg", price: "$12.00" },
    { id: 3, title: "Hello", img: "/images/picsermon.jpg", price: "$12.00" }
  ]
  const serciveSec = () => {
    document.getElementById('service-main').style.display = 'block';
    document.getElementById('service-main').ariaHidden = true;

    document.getElementById('desrip-main').style.display = 'none'
    document.getElementById('desrip-main').ariaHidden = false
    document.getElementById('main-locate-service').classList.add('active');
    document.getElementById('main-locate-descip').classList.remove('active');

    // document.getElementById('service-main').style.display = 'none';    
    // document.getElementById('desrip-main').style.display = 'block';
    // document.getElementById('main-locate-service').style.displa
    // y = 'none'
  }
  const descipSec = () => {
    // alert('hello Desc')
    document.getElementById('service-main').style.display = 'none';
    document.getElementById('service-main').ariaHidden = false;

    document.getElementById('desrip-main').style.display = 'block';
    document.getElementById('desrip-main').ariaHidden = true;
    document.getElementById('main-locate-service').classList.remove('active');
    document.getElementById('main-locate-descip').classList.add('active');


  }
  const [cond, setCond] = useState(false);
  // let btnStars = document.querySelectorAll('.star');
  // let productName = ""
  // const ratingStar = () => {
  //   let btnStars = document.querySelectorAll('.star');

  //   // console.log(btnStars);
  //   // let btnStart = document.getElementById('btn-start');
  //   btnStars.forEach((val) => {
  //     val.children[0].classList.replace('fa-regular', 'fa-solid');
  //   })

  // console.log(btnStart.children[0].className);

  // if (btnStart.children[0].className != 'fa-solid') {
  // }else{
  //   btnStart.children[0].classList.replace('fa-solid', 'fa-regular');
  // }





  // alert('hello')
  // fa-regular
  // let btns = document.querySelector('rating-icon').children;
  // console.log(btns);
  // console.log(document.getElementById('start-icon'));

  // console.log('object');
  // }
  const loading = useLoading();

  // console.log(item);
  // console.log(cart);

  const addToCart = (id) => {
    setCond(true);

    // cart.reduce(val=> console.log(val))
    // const [quantity] = cart;
    // console.log(quantity);
    // cart.map(val => val.quantity = + 1);
    // cart.map(val=> val.quantity += 1);
    // cart.map(val=> val.quant += 1);
    // cart.map(val=> setQuat(val.quant += 1));
    cart.map(val => setQuatity(val.quant += 1));
    // cart.map(val=> setQuat(val.quantity += 1));
    // cart.map(val=> val.quantity = val.quantity + 1);
    localStorage.setItem("product", JSON.stringify(cart));
    // setCart(JSON.parse(localStorage.getItem("product")));


    // console.log(cart.quantity);
    // console.log(id);
    setTimeout(() => {
      setCond(false);
      // console.log(cart.quantity);
      // cart.push({ id: id, quantity: cart.quantity + 1 });
      // localStorage.setItem("product", JSON.stringify(cart));
    }, 3000);
    // setCond(false)
    // console.log(id);
    // setProductCond(true)
    // let quantity = 1;
    // cart.push({prodictId: id, quantity: quantity})
    // cart.push({ prodictId: id })
    // loading ? cart.push({prodictId: id, quantity: quantity}) : null   

  }
  console.log(obj);
  // console.log(cart);



  const dataSub = async (e) => {
    e.preventDefault();
    // e.currentTarget.reset();
    // if(!inputRate.rating ){
    //   alert("please rating or views product required");   
    //   return;  
    // }
    alert(inputRate.rating + " " + inputRate.review + " " + inputRate.name + " " + inputRate.email);
    // if()
    const res = await review(obj._id, inputRate);
    if (res.status === 201) setInputRate(objRates);
  }
  return (
    loading ? <>
      {/* code start */}
      {/* <div className="single-pro-details">
            <form action="addtocart.php" method="post">
                <h4>Man's Fashion T-Shirt</h4>
                <h2>$139.00</h2>
                <div className="mb-3">
                    <input type="number" value="1"/>
                    <button className="btn btn-primary btn-card">Add To Cart</button>

                </div>
                <p>A product description is a form of marketing copy used to describe and explain the benefits of your
                    product. In other words, it provides all the information and details of your product on your
                    ecommerce
                    site. These product details can be one sentence, a short paragraph or bulleted.</p>
            </form>

        </div> */}
      {/* <section className="container w-75 my-5"> */}
      {cond ? <LoadingBox /> :
        <section className="product-content my-5">
          <div className="main-forumbox">
            <div className="genralbox">
              <div className="home-staff-link">
                <ul>
                  <li><a href="#">Home</a></li>
                  <i className="fa-sharp fa-solid fa-chevron-right"></i>
                  <li><a href="#">Product</a></li>
                  <i className="fa-sharp fa-solid fa-chevron-right"></i>
                  <li><a href="#">{obj?.title}</a></li>

                </ul>
              </div>
              <div className="sorting-filter view-cart-main  d-none">
                <div className="fiter-title">
                  {/* <p className='mb-0'>“Act” has been added to your cart.</p> */}
                  <p className='mb-0'>“{obj?.title}” has been added to your cart.</p>
                </div>
                <button type="submit" className="btn-mail-box btn-viewcart">View Cart</button>
              </div>
              {/* code */}
              <div className="container my-5 p-0">
                <div className="row align-items-centers">
                  <div className="col-12 col-lg-6">
                    <div className="product-img">
                      {/* <img src={obj.image} alt="" /> */}
                      <img src={"/images/" + obj?.image} alt="" />
                    </div>
                  </div>
                  <div className="col">
                    <div className="product-detail">
                      {/* <h2 className='mb-0'>{obj.name}</h2> */}
                      <h2 className='mb-0'>{obj?.title}</h2>
                      <div className="custom-reviews">
                        <ul className="rating-icon ps-0 pe-2 mb-0">
                          <li className="star"><i className="fa fa-star"></i></li>
                          <li className="star"><i className="fa fa-star"></i></li>
                          <li className="star"><i className="fa fa-star"></i></li>
                          <li className="star"><i className="fa fa-star"></i></li>
                          <li className="star"><i className="fa fa-star"></i></li>
                        </ul>
                        {/* <div className="rating-icon">
                          <button><i className="fa-solid fa-star"></i></button>
                          <button><i className="fa-solid fa-star"></i></button>
                          <button><i className="fa-solid fa-star"></i></button>
                          <button><i className="fa-solid fa-star"></i></button>
                        </div> */}
                        <a href='#desrip-main' className=''>({reviews.length} customer reviews)</a>
                        {/* <a href='#main-locate-descip' className='px-2'>(2 customer reviews)</a> */}
                      </div>
                      <div>
                        {/* <p className='border-price price' style={{ margin: '1rem 0' }}>$35.00</p> */}
                        <p className='border-price width-line'>${obj?.price}</p>
                        {/* <p className='mb-0 prod-desc'>{obj.description}</p> */}
                        <p className='mb-0 prod-desc'>{obj?.description?.substring(0, 295) + "..."}</p>
                      </div>
                      <div className="quantity">
                        <div className="quant-box mss-0">
                          {/* <input type="text" value={quant} readOnly /> */}
                          <input type="text" value={obj?.quantity ?? quant} readOnly />
                          <div className='quant-btns'>
                            <button onClick={() => setQuat(quant + 1)}><i className="fa-solid fa-chevron-up"></i></button>

                            <button onClick={() => quant > 1 && setQuat(quant - 1)}><i className="fa-solid fa-chevron-down"></i></button>
                          </div>

                        </div>
                        <button type="submit" className="btn-mail-box btn-viewcart btnaddcart" onClick={() => addToCart(obj.id)}>Add to Cart</button>
                      </div>
                      <div className="catagories-sm">
                        <p className='mb-0 paracol'>Categories:</p>
                        <a href="" className='text-decoration-none px-1 text-dark'>Clothing, {obj?.catagory},</a>
                        <a href="" className='text-decoration-none px-1 text-dark'>Hoodies</a>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="product-img-relate">
                  <img src="/images/sermonmain.jpg" alt="" />
                  <img src="/images/sermonmain.jpg" alt="" />
                  <img src="/images/sermonmain.jpg" alt="" />
                </div>
                <div className="single-post">
                  <ul className="tab-nav">
                    <li className="nav-item">
                      <a className="nav-link active" href="#desrip-main" onClick={descipSec}
                        id="main-locate-descip">Description</a>
                    </li>
                    <li className="nav-item">
                      <a className="nav-link" aria-current="page" href="#service-main" onClick={serciveSec}
                        id="main-locate-service">Reviews {`(${obj?.reviews?.length})`}</a>
                    </li>
                  </ul>
                  <div className="tab-content tab-gallery">
                    <div id="desrip-main" aria-labelledby="ui-id-1" role="tabpanel" aria-hidden="true"
                      className="ui-tabs-panel product-description">
                      <p>{obj?.description}</p>
                    </div>
                    <div id="service-main" aria-labelledby="ui-id-1" role="tabpanel" aria-hidden="false"
                      className="ui-tabs-panel">
                      {/* {reviews.map(val => <PersonReview key={val._id} img={val.img} date={val.createdAt} comment={val.review} name={val.name} rating={val.rating} reviews={reviews} /> */}
                      {obj?.reviews?.map(val => <PersonReview key={val._id} img={obj.image} date={val.createdAt} comment={val.review} name={val.name} rating={val.rating} reviews={obj.reviews} />
                      )}
                      <div className="discussion-box bg-light reviews-box">
                        <div className="child-discussion">
                          <h2 className='ps-0 mb-0'>Add a review</h2>
                          <p className='ps-0 mb-0 fs-6'>Your email address will not be published. Required fields are marked <span className='text-danger'>*</span>
                          </p>
                          <form method="POST" onSubmit={dataSub}>
                            <div>
                              <label htmlFor="">Your Rating <span className='text-danger fs-5'>*</span></label>
                              <ul className="rating-icon ps-0">
                                <li className="star"><i className="fa fa-star"></i></li>
                                <li className="star"><i className="fa fa-star"></i></li>
                                <li className="star"><i className="fa fa-star"></i></li>
                                <li className="star"><i className="fa fa-star"></i></li>
                                <li className="star"><i className="fa fa-star"></i></li>
                              </ul>
                              {/* <p className="output"> Ratings </p> */}

                              {/* <div className="rating-icon">
                              <button className='star' onMouseOver={ratingStar} onMouseOut={ratingStars}><i className="fa-regular fa-star"></i></button>
                                <button className='star' onMouseOver={ratingStar} onMouseOut={ratingStars}><i className="fa-regular fa-star"></i></button>
                                <button className='star' onMouseOver={ratingStar} onMouseOut={ratingStars}><i className="fa-regular fa-star"></i></button>
                                <button className='star' onMouseOver={ratingStar} onMouseOut={ratingStars}><i className="fa-regular fa-star"></i></button>
                                <button className='star' onMouseOver={ratingStar} onMouseOut={ratingStars}><i className="fa-regular fa-star"></i></button>
                              </div> */}
                            </div>
                            <div className=''>
                              <label htmlFor="">Your Reviews <span className='text-danger fs-5'>*</span></label>
                              <textarea name="review" id="message" cols="85" rows="8" onChange={InputEvent} value={inputRate.review} required></textarea>
                            </div>
                            <div className=''>
                              <label htmlFor="">Name <span className='text-danger fs-5'>*</span></label>
                              <input type="text" name="name" id="" onChange={InputEvent} value={inputRate.name} required />
                            </div>
                            <div className='mb-3'>
                              <label htmlFor="">Email <span className='text-danger fs-5'>*</span></label>
                              <input type="email" name='email' onChange={InputEvent} value={inputRate.email} required />
                            </div>
                            <button type="submit" className="btn-commt">Submit</button>
                          </form>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
                <div className="relate-ser-par">
                  <div className="mount-prducts relate-sermon">
                    <h4>Related Porduct</h4>
                    <div className="row mt-4">
                      {product.slice(0, 3).map(val => <ProductArticle key={val.id} img={"/images/" + val.image} title={val.title} price={val.price} />)}
                    </div>
                  </div>
                </div>

              </div>
            </div>
            <div className='sidebar-wrapper-outer'>
              <div className="widget-area-right">
                <div className="userdash bg-light">
                  <div className="user d-flex">
                    <figure className="img-box mb-0">
                      <img src="/images/defauktplaceholder.jpg" alt="" />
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
                <div className="guest-forms">
                  <p className="py-2 my-4 text-dark price-heading">Shopping Cart</p>
                  <div className="shopping-cart">
                    {cart.length > 0 ? <>
                      {item.map(val => {
                        return val.map(prod => <ul style={{ borderBottom: "1px solid #ccc" }} className='productpopular'>
                          <div className="uri-popular w-75">
                            <h4 className="text-dark">{prod.name}</h4>
                            {/* {console.log(prod.quantiy)} */}
                            {/* <p className='mb-0 py-1 fst-italic'>{prod.quantiy} <span style={{ fontSize: '12px' }}>x</span> ${prod.price}</p> */}
                            {/* <p className='mb-0 py-1 fst-italic'>{quant} <span style={{ fontSize: '12px' }}>x</span> ${prod.price}</p> */}
                            {/* <p className='mb-0 py-1 fst-italic'>{quant} <span style={{ fontSize: '12px' }}>x</span> ${prod.price}</p> */}
                            {/* <p className='mb-0 py-1 fst-italic'>{prod.quantiy} <span style={{ fontSize: '12px' }}>x</span> ${prod.price}</p> */}
                            <p className='mb-0 py-1 fst-italic'>{quantity} <span style={{ fontSize: '12px' }}>x</span> ${prod.price}</p>
                            {/* <p className='mb-0 py-1 fst-italic'>{cart.quantity} <span style={{ fontSize: '12px' }}>x</span> ${prod.price}</p> */}
                          </div>
                          <div className='pop-info w-25 position-relative'>
                            <a href='#'><img src={prod.image} alt="" /></a>
                            <button className="btn-product-cross"> <i className="fa-solid fa-xmark"></i></button>
                          </div>
                        </ul>)
                      }
                      )}
                      <p> <span style={{ fontWeight: "600" }}>Subtotal: </span>$180.00</p>
                      <div className="btns-cart-goup">
                        <button type="submit" className="btn-mail-box btn-viewcart btnaddcart me-2">view cart</button>
                        <button type="submit" className="btn-mail-box btn-viewcart btnaddcart">Checkout</button>
                      </div>
                    </> :
                      <p className="text-capitalize mb-0">No products in the cart.</p>

                    }
                    {/* {cart.length > 0 ? <>  */}
                    {/* {item.map(val => { */}
                    {/* let itemsc = [...val]; */}
                    {/* return  */}
                    {/* {item.map(val => <ul style={{ borderBottom: "1px solid #ccc" }} className='productpopular'>
                      <div className="uri-popular w-75">
                        <h4 className="text-dark">{val.name}</h4>
                        <p className='mb-0 py-1 fst-italic'>{val.quantiy} <span style={{ fontSize: '12px' }}>x</span> ${val.price}</p>
                      </div>
                      <div className='pop-info w-25 position-relative'>
                        <a href='#'><img src={val.image} alt="" /></a>
                        <button className="btn-product-cross"> <i className="fa-solid fa-xmark"></i></button>
                      </div>
                    </ul>)
                  }
                    <p> <span style={{ fontWeight: "600" }}>Subtotal: </span>$180.00</p>
                    <div className="btns-cart-goup">
                      <button type="submit" className="btn-mail-box btn-viewcart btnaddcart me-2">view cart</button>
                      <button type="submit" className="btn-mail-box btn-viewcart btnaddcart">Checkout</button>
                    </div></> :
                    <p className="text-capitalize mb-0">No products in the cart.</p>
                  } */}
                  </div>
                  <p className="py-2 my-4 text-dark price-heading">Popular Products</p>
                  <div className="popul-products custom-post">
                    {/* {storeArr.map(val => */}
                    {product.map(val =>
                      <ul style={{ borderBottom: "1px solid #ccc" }} className='productpopular'>
                        <div className="uri-popular">
                          <h4 className="text-dark">{val.title}</h4>
                          <span className="entry-meta-popular">
                            <div className="rating-icon">
                              {/* <li className="star"><i className="fa fa-star"></i></li> */}
                              <button><i className="fa-solid fa-star"></i></button>
                              <button><i className="fa-solid fa-star"></i></button>
                              <button><i className="fa-solid fa-star"></i></button>
                              <button><i className="fa-solid fa-star"></i></button>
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
        </section>}
      {/* {cond ? <LoadingBox/> : null} */}
      {/* {productCont ? cart.push({ prodictId: id, quantity: 1 }) : <LoadingBox />} */}
    </>

      : <LoadingBox />

  )
}
