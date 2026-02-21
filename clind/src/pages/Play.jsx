import React, { useEffect, useState } from 'react'
import { morePOp, moreSer } from '../arrays/moreserarr'
import { MoreSermon } from '../component/MoreSermon'
import { Relate_Sermon } from '../component/Relate-Sermon'
import { useNavigate, useParams } from 'react-router-dom'
import { sermonArr, relateSermon } from '../arrays/sermonarr'
import { LoadingBox } from '../component/LoadingBox'
import { useLoading } from '../hook/useLoading'
import { commentPost, sermonReviews } from '../api/serverapi'
import { useSermons } from '../hook/useSermons'

export const Play = () => {
  const { id } = useParams();
  const defCom = { name: "", email: "", website: "", comment: "" };
  const [obj, setObj] = useState();
  const [comObj, setComObj] = useState(defCom);
  const navigate = useNavigate();
  // const [view, setView] = useState(parseInt(localStorage.getItem('view')) || 0);
  // const [view, setView] = useState(parseInt(0));

  // const [view, setView] = useState(parseInt(localStorage.getItem(`Semon ${id}`) || 0));
  const [view, setView] = useState(parseInt(localStorage.getItem('views') || 0));

  // const [view, setView] = useState(0);
  // localStorage.setItem("view", view);

  // const { sermons } = useSermons(50);
  const { sermons } = useSermons(1, 50);
  // console.log("Ser", sermons)
  // console.log(obj)
  const [pageNumber, setPageNumber] = useState(1);
  const sermonReview = async () => {
    let res = await sermonReviews(obj._id, { view });
  }

  useEffect(() => {
    setObj(...sermons.filter(val => val.name.replaceAll(" ", "-").toLowerCase() === id))
    // localStorage.setItem(`Semon ${id}`, view);
    // setView(view + 1)
  }, [sermons, id]);

  useEffect(() => {
    // localStorage.setItem(`Semon ${id}`, view);
    // localStorage.setItem(`Semon ${id}`, view);
    setView(view + 1)
    localStorage.setItem(`views`, view);
    // sermonReview();
    // localStorage.removeItem(`Semon ${id}`);
    }, []);
    // }, [id]);
  // }, [sermons]);
  const mostPoP = () => {
    document.getElementById('sermon-tab-1').style.display = "none";
    document.getElementById('sermon-tab').style.display = "block";

    document.getElementById("most-rec").classList.remove("active");
    document.getElementById("most-pop").classList.add("active");

  }
  const mostRec = () => {
    document.getElementById("most-rec").classList.add("active");
    document.getElementById("most-pop").classList.remove("active");

    document.getElementById('sermon-tab-1').style.display = "block";
    document.getElementById('sermon-tab').style.display = "none";
  }

  function watchMsg() {
    document.getElementById("listen-sermon").classList.remove("active");
    document.getElementById("read-sermon").classList.remove("active");
    document.getElementById("download-sermon").classList.remove("active");
    document.getElementById("watch-sermon").classList.add("active");
    document.getElementById("watching").style.display = "block";
    document.getElementById("watching").ariaHidden = true;
    document.getElementById("listening").style.display = "none";
    document.getElementById("listening").ariaHidden = false;

    document.getElementById("reading").style.display = "none";
    document.getElementById("downloading").style.display = "none";
  }
  function listenMsg() {
    document.getElementById("listen-sermon").classList.add("active");
    document.getElementById("watch-sermon").classList.remove("active");
    document.getElementById("download-sermon").classList.remove("active");
    document.getElementById("read-sermon").classList.remove("active");

    document.getElementById("listening").style.display = "block";
    document.getElementById("listening").ariaHidden = true;

    document.getElementById("watching").style.display = "none";
    document.getElementById("watching").ariaHidden = false;

    document.getElementById("downloading").style.display = "none";
    document.getElementById("reading").style.display = "none";


  }
  function readMsg() {
    document.getElementById("read-sermon").classList.add("active");
    document.getElementById("download-sermon").classList.remove("active");
    document.getElementById("listen-sermon").classList.remove("active");
    document.getElementById("watch-sermon").classList.remove("active");



    document.getElementById("reading").style.display = "block";
    document.getElementById("reading").ariaHidden = true;

    document.getElementById("watching").style.display = "none";
    document.getElementById("listening").style.display = "none";
    document.getElementById("downloading").style.display = "none";



  }
  function downMsg() {
    document.getElementById("download-sermon").classList.add("active");
    document.getElementById("read-sermon").classList.remove("active");
    document.getElementById("listen-sermon").classList.remove("active");
    document.getElementById("watch-sermon").classList.remove("active");



    document.getElementById("downloading").style.display = "block";
    document.getElementById("downloading").ariaHidden = true;

    document.getElementById("reading").style.display = "none";
    document.getElementById("listening").style.display = "none";
    document.getElementById("watching").style.display = "none";


  }
  const InputEvent = (e) => {
    const { value, name } = e.target;
    setComObj({ ...comObj, [name]: value });
  }
  const loading = useLoading();


  // console.log('Sermon', obj);
  const dataSub = async (e) => {
    e.preventDefault();
    if (!comObj.name) {
      alert("pleas reauired fileds");
    }
    // const res = await commentPost(id, comObj);
    // const res = await commentPost(title, comObj);
    // const res = await commentPost(comObj, "");
    // const res = await commentPost(comObj, obj._id);
    // const res = await commentPost(comObj, id);
    const res = await commentPost(comObj, obj._id);

    if (res.status === 201) {
      setComObj(defCom);
      alert(res.data.msg);
    }

    // console.log(comObj);
  }

  const prevSermon = () => {
    loading.setLoading(false);
    setTimeout(() => {
      loading.setLoading(true);
    }, 1000);
    navigate('/sermon/play/' + sermons[0]?.name.replaceAll(' ', '-').toLowerCase())
  }
  const nextSermon = () => {
    loading.setLoading(false);
    setTimeout(() => {
      loading.setLoading(true);
    }, 1000);
    navigate('/sermon/play/' + sermons[1]?.name.replaceAll(' ', '-').toLowerCase())
  }
  return (
    loading.loading ? <section className="discover-section my-5">
      <div>
        <div className="sermon-bars">
          <div className="serartmount d-blocks">
            <div className="home-staff-link">
              <ul>
                <li><a href="#">Home</a></li>
                <i className="fa-sharp fa-solid fa-chevron-right"></i>
                <li><a href="#">Sermons</a></li>
                <i className="fa-sharp fa-solid fa-chevron-right"></i>
                <li><a href="#">{obj?.name}</a></li>
              </ul>
              {/* <h3 className="sermon-headings">{obj.title} */}
              <h3 className="border-bottom-0">{obj?.name}
              </h3>
              <div className="dat-box">
                <a><i className="fa-regular fa-clock"></i> {
                  obj?.createdAt?.substring(0, 10) + ' . '}{obj?.update?.substring(0, 10)}</a>
                <a href="" className=""><i className="fa-solid fa-user pe-1"></i>{obj?.author}</a>
                <a href=""><i className="fas fa-file-alt pe-1"></i>{obj?.topic}</a>
                <a href=""><i className="fas fa-book pe-1"></i>{obj?.book}</a>
                <a href=""><i className="fas fa-copy pe-1"></i>{obj?.series}</a>

                {/* <a><i className="fa-regular fa-clock"></i> {
                  obj?.update?.substring(0, 10) + ' '}</a> */}

                {/* <a style={{ color: "#777", fontSize: "14px" }}><i className="fa-regular fa-clock"></i> SEPTEMBER 3,
                  2016
                  —BY PR. MIKE
                  HERNANDEZ </a> */}
                <a><i className="fa-regular fa-eye me-1"></i>{view}</a>
                <a><i className="fa-regular fa-comment"></i> {obj?.comments.length || 0}</a>
                {/* <a><i className="fa-regular fa-comment"></i> {obj?.view || 0}</a> */}
                {/* <a><i className="fa-regular fa-eye me-1"></i>{view}</a>
                <a><i className="fa-regular fa-eye me-1"></i>{view}</a> */}
              </div>
              <div className="locations">
                <div className="link-icon">
                  <a href="#" className="fac-sha text-decoration-none"><i
                    className="fa-brands fa-facebook-f"></i>Shared
                    on Facebook</a>
                  <a href="#" className="twi-sha text-decoration-none"><i
                    className="fa-brands fa-twitter"></i>Tweet
                    on Twitter</a>
                  <a href="#" className="lin-sha text-decoration-none"><i
                    className="fa-brands fa-linkedin-in"></i></a>
                  <a href="#" className="pin-sha text-decoration-none"><i
                    className="fa-brands fa-pinterest"></i></a>
                  <a href="#" className="env-sha text-decoration-none"><i
                    className="fa-solid fa-envelope"></i></a>
                </div>
              </div>
            </div>
            {/* <div> */}
            {/* <article> */}
            <div className="thumbnail-sermon">
              {/* <img src="/images\sermonmain.jpg" alt="" /> */}
              {/* <img src={"/images/" + obj?.image} alt="" /> */}
              <img src={`/images/${obj.image ? obj?.image : "defauktplaceholder.png"}`} alt="" />
            </div>
            {/* </article> */}
            {/* </div> */}
            <div className="single-post">
              {/* <div className="img-sermon">
                <img src="/images/sermonmain.jpg"
                  alt="" />
              </div> */}
              <ul className="tab-nav justify-content-end">
                <li className="nav-item">
                  <a className="nav-links" href="#downloading" id="download-sermon"
                    onClick={downMsg}>Download</a>
                </li>
                <li className="nav-item">
                  <a className="nav-links active" aria-current="page" href="#reading" id="read-sermon" onClick={readMsg}>Read</a>
                </li>
                <li className="nav-item">
                  <a className="nav-links" href="#listening" id="listen-sermon"
                    onClick={listenMsg}>Listen</a>
                </li>
                <li className="nav-item">
                  <a className="nav-links" href="#watching" id="watch-sermon"
                    onClick={watchMsg}>Watch</a>
                </li>
              </ul>
              <div className="tab-content tab-gallery">
                <div id="watching" aria-labelledby="ui-id-1" role="tabpanel" aria-hidden="true"
                  className="ui-tabs-panel ui-corner-bottom ui-wiget-content">
                  <div className="wacht-sec">
                    <iframe width="100%" height="450"
                      src="https://www.youtube.com/embed/v1ptRnr_XD4?si=ma6YozInVgY492Cs"
                      title="YouTube video player" frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen></iframe>
                  </div>
                </div>
                <div id="listening" aria-labelledby="ui-id-1" role="tabpanel" aria-hidden="false"
                  className="ui-tabs-panel ui-corner-bottom ui-wiget-content ">
                  <div className="listen-sec bg-light ">
                    <div className="music-container">
                      <div className='py-4'>
                        <p id="artist" className="">You are listening to:</p>
                        {/* <p id="title" className="text-capitalize">{title}</p> */}
                        <p id="title" className="text-capitalize">{id}</p>
                        <div className="music-img">
                          <img src="/images/headphonesd.png" alt="" className="audio-thumbnail" />
                        </div>
                        <audio src="/images/videoplayback.m4a"></audio>
                      </div>
                      <div className="main__progBars">
                        <div className="music_controls">
                          <i className="fa fa-play main-button" id="play" title="Play"></i>
                          <div className="progress_duration_meter">
                            <div id="current-time">
                              0:00
                            </div>
                            <div className="progressBars" id="progressBars">
                              <div className="progressBtn" id="progressBtn"></div>
                              <span id="progres-inner">
                              </span>
                            </div>
                            <div id="duration">
                              2:44
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div id="reading" aria-labelledby="ui-id-1" role="tabpanel" aria-hidden="false"
                  className="ui-tabs-panel ui-corner-bottom ui-wiget-content">
                  <div className="read-secas">
                    <div className="msg-read">
                      <div className="read-img">
                        {/* <img src="https://www.probewise.com/demo/wise-church/wp-content/uploads/2016/09/coffee-fellowship.jpg" */}
                        <img src={"/images/"+ !obj.image ? "https://www.probewise.com/demo/wise-church/wp-content/uploads/2016/09/coffee-fellowship.jpg" : + obj?.image}
                          alt="" />
                      </div>
                      <div>
                        <p>{obj?.description}</p>
                        {/* <p className="text-end py-3">{obj.short_desc}</p> */}
                        {/* <p className="text-center">{obj.short_desc_two}</p> */}
                      </div>
                    </div>
                  </div>
                </div>
                <div id="downloading" aria-labelledby="ui-id-1" role="tabpanel" aria-hidden="false"
                  className="ui-tabs-panel ui-corner-bottom ui-wiget-content">
                  <div className="download-section bg-light">
                    <div className="download-buttons">
                      <a href="#" download=""><i className="fa-solid fa-video"></i>Download video</a>
                      <a href="" download="audio"><i className="fa-solid fa-headphones"></i>Download audio</a>
                      <a href="https://www.probewise.com/demo/wise-church/wp-content/uploads/2016/09/Eternal-Redemption-Through-Jesus-Christ.pdf"
                        download="Message-Dr"><i className="fa-solid fa-file-lines"></i>Download pdf</a>
                    </div>
                    <p className="note"><span>Note: </span> To download, click the button. If it doesn't work, right
                      click,
                      then click "Save Link As." Download only works if media is stored within this site</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relate-ser-par">
              <div className="locations">
                <div className="link-icon w-100 d-flex lh-base">
                  <a href="#" className="fac-sha text-decoration-none"><i
                    className="fa-brands fa-facebook-f"></i>Shared
                    on Facebook</a>
                  <a href="#" className="twi-sha text-decoration-none"><i
                    className="fa-brands fa-twitter"></i>Tweet
                    on Twitter</a>
                  <a href="#" className="lin-sha text-decoration-none"><i
                    className="fa-brands fa-linkedin-in"></i></a>
                  <a href="#" className="pin-sha text-decoration-none"><i
                    className="fa-brands fa-pinterest"></i></a>
                  <a href="#" className="env-sha text-decoration-none"><i
                    className="fa-solid fa-envelope"></i></a>
                </div>
              </div>
              {/* <div className="prev-sermon">
                <p>Previous Sermon</p>
                <a href="#">The Call to Remember God</a>
              </div> */}
              <div className="prev-nextbox">
                {/* <div className="prev-sermon" onClick={()=> navigate('/sermon/play/'+id)}> */}
                {/* {console.log(id)} */}
                <div className="prev-sermon" onClick={prevSermon}>
                  {/* <div className="prev-sermon" onClick={()=> location.href='/sermon/play/'+sermons[0]?.name.replaceAll(' ', '-').toLowerCase()}> */}

                  <p>Previous Sermon</p>
                  {/* <a href="#">The Call to Remember God</a> */}
                  {/* <a href={`/play${obj?.name}`}>{obj?.name}</a> */}
                  <a href={`${sermons[0]?.name.replaceAll(' ', '-').toLowerCase()}`}>{sermons[0]?.name}</a>
                </div>
                <div className="prev-sermon next-sermon" onClick={nextSermon}>
                  <p>Next Sermon</p>
                  <a href={`${sermons[1]?.name.replaceAll(' ', '-').toLowerCase()}`}>{sermons[1]?.name}</a>
                </div>
              </div>
              <div className="relate-sermon mb-5">
                {/* <h4>Related Sermon</h4> */}
                <h4>Related Sermon</h4>
                <div className="row gy-4 mt-auto">
                  {sermons.slice(0, 6).map(val => <Relate_Sermon key={val.id} title={val.name} img={val.image} />)}
                  {/* {sermons.slice(0,5).map(val => <Relate_Sermon key={val.id} title={val.name} img={"/images/"+ val.image || "/images/default_placeholder.png"} />)} */}
                </div>
                {/* <div className="article-sermon">
                  <article>
                    <figure>
                      <img src="images/bgblog.jpeg" alt="" />
                    </figure>
                    <h5>Reasons to Praise God in Everything we do
                    </h5>
                  </article>
                </div>
                <div className="article-sermon">
                  <article>
                    <figure>
                      <img src="images/bgblog.jpeg" alt="" />
                    </figure>
                    <h5>We are Created for Good Works</h5>
                  </article>
                </div>
                <div className="article-sermon">
                  <article>
                    <figure>
                      <img src="images/bgblog.jpeg" alt="" />
                    </figure>
                    <h5>
                      Love God Above All

                    </h5>
                  </article>
                </div>
                <div className="article-sermon">
                  <article>
                    <figure>
                      <img src="images/bgblog.jpeg" alt="" />
                    </figure>
                    <h5>Reasons to Praise God in Everything we do
                    </h5>
                  </article>
                </div>
                <div className="article-sermon">
                  <article>
                    <figure>
                      <img src="images/bgblog.jpeg" alt="" />
                    </figure>
                    <h5>Reasons to Praise God in Everything we do
                    </h5>
                  </article>
                </div>
                <div className="article-sermon">
                  <article>
                    <figure>
                      <img src="images/bgblog.jpeg" alt="" />
                    </figure>
                    <h5>Reasons to Praise God in Everything we do
                    </h5>
                  </article>
                </div> */}
              </div>
              <div className="discussion-box bg-light">
                <div className="child-discussion">
                  <h5>Join the Discussion</h5>
                  <p>Your email address will not be published. Required fields are marked <span>*</span>
                  </p>
                  <form method="POST" onSubmit={dataSub}>
                    <textarea name="comment" id="message" cols="85" rows="10"
                      placeholder="Your comment here *" onChange={InputEvent} autoComplete='off' value={comObj.comment}></textarea>
                    <div className="d-flex">
                      <input type="text" name="name" id="" placeholder="Your name here *" onChange={InputEvent} required value={comObj.name} />
                      <input type="email" placeholder="your email here *" name='email' onChange={InputEvent} required value={comObj.email} />
                      <input type="text" name="website" id="" placeholder="your website here" onChange={InputEvent} required value={comObj.website} />
                    </div>
                    <button type="submit" className="btn-commt mt-3">Post Comment</button>
                  </form>
                </div>
              </div>
            </div>
          </div>
          <div className="sidebar-wrapper-outer">
            <div className="widget-area-right">
              <aside id="carbon_fields_wise_subside_widget-5">
                <div className="widget-titlle">
                  <h2 className="">SUBSCRIBE TO MOUNT OLIVE</h2>
                </div>
                <div className="subscribe-box">
                  <span>Get updated from the latest posts straight to your mailbox!</span>
                  <form action="" method="post">
                    <div className="mb-3">
                      <input type="email" placeholder="Enter Email Address" className="form-controls"
                        id="" name="sub-email" />
                    </div>
                    <button type="submit" className="btn-mail-box">Submit</button>
                  </form>
                </div>
              </aside>
              <aside className="newevents-list position-sticky">
                <div className="event-title d-flex justify-content-around">
                  <a href="#" className="active" id="most-pop" onClick={mostPoP}>Most Popular</a>
                  <a href="#" className="" id="most-rec" onClick={mostRec}>Most Recent</a>
                </div>
                <div className="custom-post sermon-post" id="sermon-tab">
                  {/* {moreSer.map(val => <MoreSermon key={val.id} title={val.title} img={val.img} date={val.date} />)} */}
                  {sermons.slice(0, 4).map(val => <MoreSermon key={val._id} title={val.name} img={val.image} date={val.update} />)}
                </div>
                <div className="custom-post sermon-post" id="sermon-tab-1">
                  {sermons.slice(4, 8).map(val => <MoreSermon key={val._id} title={val.name} img={val.image} date={val.update} />)}
                </div>
              </aside>
            </div>
          </div>
        </div>
      </div>
    </section> : <LoadingBox />

  )
}
