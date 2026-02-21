import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap'
import { Navbar } from './component/header/Nabar';
import { MainPage } from './pages/MainPage';
import { useTitle } from './hook/useTite';
import { Footer } from './component/header/Footer';
import { StaffLeader } from './pages/StaffLeader';
import { ViewProfile } from './pages/ViewProfile';
import { ChurchHistory } from './pages/ChurchHistory';
import { Genral_Form } from './pages/Genral_Form';
import { Sermon } from './pages/Sermon';
import Contact from './pages/Contact';
import { Watch } from './pages/Watch';
import { LatestNews } from './pages/LatestNews';
import { BlogDetails } from './pages/BlogDetails';
import { Login } from './pages/Login';
import { Donate } from './pages/Donate';
import { Minitries } from './pages/Minitries';
import { MainLocation } from './pages/MainLocation';
import { ProductDetails } from './pages/ProductDetails';
import { Play } from './pages/Play';
import { Register } from './pages/Register';
import { Ps_ProfileNextPG } from './pages/Ps_ProfileNextPG';
import { Cart } from './pages/Cart';
import { Store } from './pages/Store';
import { AdminDashboard } from './pages/AdminDashboard';
import { Dashboard } from './pages/page/Dashboard';
import { Navigate, Route, Routes } from 'react-router-dom';
import { Error } from './component/Error';
import {ToastContainer} from 'react-toastify'
import { Profile } from './pages/page/Profile';
import { Admin_Contact } from './pages/page/Contact';
import { Form } from './pages/page/Form';
import { Product } from './pages/page/Product';
import { Sliders } from './pages/page/Sliders';
import { SliderAdd } from './pages/page/SliderAdd';
import { Details } from './pages/page/Details';
import { AddProfile } from './pages/page/AddProfile';
import { SermonAdmin } from './pages/page/Sermon';
import { Admin_News } from './pages/page/latest-news';
import { DontePage } from './pages/page/Donate';
import { Event } from './pages/page/Event';
import { ProductAdminDetails } from './pages/page/ProductDetails';
import { MinitriesAdmin } from './pages/page/Minitries';
import { addSliders } from './api/serverapi';
import Photos from './pages/Photos';

const App = () => {
  useTitle();
  return (
    <>
    <Navbar/>
      <Routes>
        <Route path='/' Component={MainPage} />
        <Route path='/people' Component={StaffLeader} />
        <Route path='/people/page/:id' Component={StaffLeader} />
        <Route path='/people/:id' Component={ViewProfile} />
        <Route path='/history' Component={ChurchHistory} />
        <Route path='/statment-of-faith' Component={ChurchHistory} />
        <Route path='/main_location' Component={MainLocation} />
        <Route path='/south_location' Component={MainLocation} />
        <Route path='/genral_form' Component={Genral_Form} />
        <Route path='/contact' Component={Contact} />
        <Route path='/sermon' Component={Sermon} />
        <Route path='/sermon/page/:id' Component={Sermon} />
        <Route path='/watch' Component={Watch} />
        <Route path='/category/news/' element={<LatestNews title="Latest News" shortdesc="Latest news happening inside and outside the church." />} />
        <Route path='/category/news/page/:id' element={<LatestNews title="Latest News" shortdesc="Latest news happening inside and outside the church." />} />
        
        <Route path='/events' element={<LatestNews title="Upcoming Events" shortdesc="The most awaited events by our church indoor or outdoor." cond={true} />} />
        <Route path='/minitries' element={<Minitries title='Mount Olive Minitries Minitries' />} /> 
        <Route path='/gallery' element={<Minitries title='Mount Olive Minitries Gallries' />} />
        {/* <Route path='/gallery/photos' element={<Minitries title='Mount Olive Minitries Gallries' />} /> */}
        <Route path='/gallery/photos/:id' element={<Photos/>} />
        <Route path='/category/blog/' element={<LatestNews title="Blog Articles" shortdesc="Useful articles which covers Biblical principles for a better christian life."/>} />
        <Route path='/:news/:id' element={<BlogDetails title='Related' />} />
        <Route path='/login' Component={Login} />
        <Route path='/register' Component={Login} />
        <Route path='/donate' Component={Donate} />
        <Route path='/shop' Component={Store} />
        <Route path='/shop/page/:id' Component={Store} />
        <Route path='/product/:id' Component={ProductDetails} />
        <Route path='/sermon/play/:id' Component={Play} />
        <Route path='/register' Component={Register} />
        <Route path='/cart' Component={Cart} />
        <Route path='/admin' Component={AdminDashboard}>
          <Route path='dashboard' Component={Dashboard} />
          <Route path='sliders' Component={Sliders} />
          <Route path='carasouel' Component={Sliders} />
          <Route path='carasouel/addition' Component={SliderAdd} />
          <Route path='slider/addition' Component={SliderAdd} />
          <Route path='ministries' Component={MinitriesAdmin} />
          <Route path='gallries' Component={MinitriesAdmin} />
          <Route path='carasouel/:id' Component={Details} />
          <Route path='carasouel/edit/:id' Component={SliderAdd} />
          <Route path='slider/edit/:id' Component={SliderAdd} />
          <Route path='profile' Component={Profile} />
          <Route path='profile/add' Component={AddProfile} />
          <Route path='sermon/add' Component={AddProfile} />
          <Route path='news/add' Component={AddProfile} />
          <Route path='blog/add' Component={AddProfile} />
          <Route path='event/add' Component={AddProfile} />
          <Route path='ministries/add' Component={AddProfile} />
          <Route path='gallries/add' Component={AddProfile} />
          <Route path='product/add' Component={AddProfile} />
          <Route path='profile/detail/:id' Component={Details} />
          <Route path='sermon/detail/:id' Component={Details} />
          <Route path='news/detail/:id' Component={Details} />
          <Route path='event/detail/:id' Component={Details} />
          <Route path='product/detail/:id' Component={ProductAdminDetails} />
          <Route path='product/edit/:id' Component={AddProfile} />          
          <Route path='profile/edit/:id' Component={AddProfile} />
          <Route path='sermon/edit/:id' Component={AddProfile} />
          <Route path='news/edit/:id' Component={AddProfile} />
          <Route path='blog/edit/:id' Component={AddProfile} />
          <Route path='event/edit/:id' Component={AddProfile} />
          <Route path='latest-news' Component={SermonAdmin} />
          <Route path='event' Component={SermonAdmin} />
          <Route path='contact' Component={Admin_Contact} />
          <Route path='sermon' Component={SermonAdmin} />
          <Route path='blogs' Component={SermonAdmin} />
          <Route path='form' Component={Form} />
          <Route path='donate' Component={DontePage} />
          <Route path='product' Component={Product} />
          <Route path='*' element={<Navigate to='/admin/dashboard'/>} />
          {/* <Route path='*'/> */}
          {/* <Route path='*' element={<Error/>} /> */}
        </Route>
        <Route path='/*' Component={Error} />
      </Routes>
      <Footer />
       <ToastContainer />
    </>
  )
}
export default App