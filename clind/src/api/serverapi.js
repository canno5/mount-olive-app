import axios from 'axios';
import { useEffect, useState } from 'react';
import { useLoading } from '../hook/useLoading';
import { LoadingBox } from '../component/LoadingBox';

const serverapi = axios.create({
    baseURL: 'http://localhost:2000/api'
});
// useAuth();
// let { stroageInToken } = useAuth();

export const register = async (data) => {
    // let { stroageInToken } = useAuth();
    // const navigate = useNavigate();
    try {
        // const res = await serverapi.post('/register', {
        //     ...data
        // });
        // const res = await serverapi.post('/register', {
        //     ...data
        // });
        const res = await serverapi.post('/register', data
        );
        return res
        // if (res.status === 201) {
        //     return res;
        // }
    } catch (err) {
        return err;
    }
}

export const login = async (data) => {
    try {
        const res = await serverapi.post('/login', data
        );
        return res
    } catch (err) {
        return err;
    }
}
export const adminPost = async (data) => {
    // let { stroageInToken } = useAuth();
    // const navigate = useNavigate();
    try {
        const res = await serverapi.post('/admin', {
            ...data
        });
        // console.log(res);
        // data:data
        // ...data,
        if (res.status === 201) {
            return res;
            // return {token:res.data.token, cond:true};
            // stroageInToken(data.token);
            // toast.success(data.message, {
            //     autoClose: 3000
            // });
            // return <NavLink to='/admin/dashboard'/>
            // return <Navigate to='/admin/dashboard'/>
            // navigate('/admin/dashboard');
        }
        // else{
        //     return false;
        // }
        // toast.error(data.message)
        // console.log(res);
    } catch (err) {
        return err;
        // console.log(err);
        // return false
    }
}
// const getData = (data)=>{
//     axios.post('/admin',{
//         method: "POST",
//         data: {data}
//     })
// }

export const addSliders = async (data) => {
    try {
        // console.log(data);
        // const res = await serverapi.post('/admin/slider', {
        //     ...data 
        // });
        const res = await serverapi.post('/admin/slider', data);
        res.status === 201 ? alert(res.data.msg) : alert(data.msg.message);
        return res;
    } catch (err) {
        // console.log('The '+ err);
        return err;

    }
}
export const getSlider = () => {
    const [slider, setSliders] = useState([]);
    const getApiData = async () => {
        try {
            const res = await serverapi.get('/admin/sliders');
            // res.status === 200 ? setSliders(res.data.msg) : setSliders([]);
            res.status === 200 ? setSliders(res.data.msg) : null;
            // useEffect(()=>{
            // },[]);
            // res.status === 200 ? setSliders(res.data) : setSliders([]);
            // console.log(res);
            // res.status === 200 ? res.data : null;
            // return res.status === 200 ? res.data : null;
            // return slider;
            // console.log(res.data);
            // console.log(res);

        } catch (error) {
            return error
        }
    }

    useEffect(() => {
        getApiData()
    }, []);
    return slider;
}
export const deleteSlider = async (id) => {
    // console.log(id);
    // const res = await fetch('/admin/slider/remove/:id');
    //    serverapi.get('/admin/slider/remove/:id') 
    const res = await serverapi.delete('/admin/slider/remove/' + id, {
        method: 'DELETE'
    });
    // res.status === 200 ? alert(res.data.msg) : alert("Noting Delete");
    res.status === 200 ? alert(res.data.msg) : null;
    // if(res.status === 200){
    // alert(res.data.msg);
    // return <Navigate to='/admin/sliders'/>

    // window.reload
    // window.relo
    // document.documentElement.relo
    // }
    // console.log(res);
}
export const updateSliderServer = async (id, file, data) => {
    // const res = await serverapi.put('/admin/slider/update/' + id, {
    //     method: 'PUT',
    //     data: data
    // });
    // data: data
    // data
    // ...data

    // const res = await serverapi.put('/admin/slider/update/' + id, {
    //     ...data
    // });
    // const res = await serverapi.put('/admin/slider/update/' + id, data);
    const res = await serverapi.put(`/admin/slider/update/${id}/${file}`, data);
    // res.status === 201 ? alert(res.data.msg) : alert("Noting Update");
    res.status === 201 ? alert(res.data.msg) : null;
    return res;
}
export const addProfile = async (data) => {
    try {
        // const res = await serverapi.post('/admin/profile', {
        //     ...data
        // });
        const res = await serverapi.post('/admin/profile', data);
        // console.log(res)
        return res;
        // res.status === 201 ? alert(res.data.msg) : alert(data.msg.message);
        // res.status === 201 ? res : alert(data.msg.message);
    } catch (err) {
        // console.log(err);
        return err;

    }
}
// export const useProfile = (limit) => {
// export const getProfile = async (pageNumber, limit = 6) => {
export const getProfile = async (pageNumber, limit) => {
    // export const getProfile = async (pageNumber =1, limit) => {
    // export const useProfile = async (pageNumber, limit) => {
    // const [profile, setProfile] = useState([]);
    // const [profile, setProfile] = useState({});
    // const [data, setData] = useState({});
    // const loading = useLoading();
    // const getProfile = async () => {
    try {
        // const res = await serverapi.get(`/admin/profiles/${pageNumber}/6`);
        const res = await serverapi.get(`/admin/profiles/${pageNumber}/${limit}`);
        return res;
        // console.log(res);
        // res.status === 200 ? res : null;

        // if (res.status === 200) {
        //     setProfile(res.data.msg)
        //     setProfile(res.data.msg)
        // }

        // res.status === 200 ? setProfile(res.data)  : null;
        // res.status === 200 && loading ? setProfile(res.data.msg) : null;
        // res.status === 200 || loading ? setProfile(res.data.msg) : <LoadingBox/>;
        // console.log(res);
        // res.status === 200 ? alert(res.data.msg) : alert(data.msg.message);
        // return res;
    } catch (err) {
        console.log('The ' + err);
        return err;
    }
    // }
    // useEffect(() => {
    //     getProfile();
    //     // },[]);
    // }, [pageNumber]);
    // },[pageNumber, profile]);
    // return profile;
}

export const deleteProfile = async (id) => {
    // console.log(id);
    // const res = await fetch('/admin/slider/remove/:id');
    //    serverapi.get('/admin/slider/remove/:id') 
    const res = await serverapi.delete('/admin/profile/remove/' + id, {
        method: 'DELETE'
    });
    console.log(res);
    // res.status === 200 ? alert(res.data.msg) : alert("Noting Delete");
    res.status === 200 ? alert(res.data.msg) : null;
    // if(res.status === 200){
    // alert(res.data.msg);
    // return <Navigate to='/admin/sliders'/>

    // window.reload
    // window.relo
    // document.documentElement.relo
    // }
    // console.log(res);
}
// export const updateProfile = async (id, data) => {
// export const updateProfile = async (fileName, data) => {
export const updateProfile = async (id, fileName, data) => {
    // const res = await serverapi.patch('/admin/profile/edit/' + id, {
    //     ...data
    // });
    // const res = await serverapi.patch('/admin/profile/edit/' + id, data);
    const res = await serverapi.patch(`/admin/profile/edit/${id}/${fileName}`, data);
    // return res;
    // console.log(res);
    res.status === 201 ? alert(res.data.msg) : null;
    return res;
}
export const addSermon = async (data) => {
    // console.log(data);
    try {
        // const res = await serverapi.post('/admin/sermon', {
        //     ...data
        // });
        const res = await serverapi.post('/admin/sermon', data);
        // res.status === 201 ? alert(res.data.msg) : alert(data.msg.message);
        return res;
    } catch (err) {
        // console.log('The '+ err);
        return err;

    }
}
// export const getSermons = async (page, limit = 6) => {
export const getSermons = async (page, limit) => {
    try {
        // const res = await serverapi.get('/admin/sermons');
        // const res = await serverapi.get(`/admin/sermons/${limit}/${page}`);
        const res = await serverapi.get(`/admin/sermons/${page}/${limit}`);
        console.log(res);
        return res.status === 200 ? res : null;
        // return res;
    } catch (err) {
        console.log('The ' + err);
        return err;

    }
}
export const deleteSermon = async (id) => {
    const res = await serverapi.delete('/admin/sermon/remove/' + id, {
        method: 'DELETE'
    });
    console.log(res);
    res.status === 200 ? alert(res.data.msg) : null;
}
export const updateSermon = async (id, file, file1, data) => {
    // const res = await serverapi.patch('/admin/sermon/edit/' + id, {
    //     ...data
    // });
    // const res = await serverapi.patch('/admin/sermon/edit/' + id, data);
    // const res = await serverapi.patch('/admin/sermon/edit/' + id + "/"+ obj, data);
    const res = await serverapi.patch(`/admin/sermon/edit/${id}/${file}/${file1}`, data);
    // return res;
    // console.log(res);
    res.status === 201 ? alert(res.data.msg) : null;
    return res;
};
export const addNewsServer = async (data) => {
    // console.log(data);
    try {
        const res = await serverapi.post('/admin/news', data);
        // res.status === 201 ? alert(res.data.msg) : alert(data.msg.message);
        return res;
    } catch (err) {
        // console.log('The '+ err);
        return err;
    }
};
// export const getNews = async (page, limit = 6) => {
export const getNews = async (page = 1, limit = 6) => {
    try {
        const res = await serverapi.get(`/admin/news/${page}/${limit}`);
        console.log(res)
        // const res = await serverapi.get(`/admin/news`);
        // console.log(res.data.msg);
        return res.status === 200 ? res : null;
    } catch (err) {
        console.log('The ' + err);
        return err;

    }
}
export const deleteNews = async (id) => {
    try {
        // const res = await serverapi.get(`/admin/news/${page}/${limit}`);
        const res = await serverapi.delete(`/admin/news/remove/${id}`);
        if (res.status === 200) {
            alert(res.data.msg);
        }
        // const res = await serverapi.delete(`/admin/news/remove/`+id);
        // console.log(res);
        // const res = await serverapi.delete(`/admin/news/remove/${id}`,{
        //     method: "DELETE"
        // });
        // method: 'DELETE'
        // return res.status === 200 ? al : null;
    } catch (err) {
        console.log('The ' + err);
        return err;

    }
}
export const updateNews = async (id, path, data) => {
    try {
        // const res = await serverapi.get(`/admin/news/${page}/${limit}`);
        const res = await serverapi.put(`/admin/news/edit/${id}/${path}`, data);
        if (res.status === 201) return res;
        // res.status === 200 ? res : null
        // console.log(res);
        // const res = await serverapi.delete(`/admin/news/remove/`+id);
        // console.log(res);
        // const res = await serverapi.delete(`/admin/news/remove/${id}`,{
        //     method: "DELETE"
        // });
        // method: 'DELETE'
        // return res.status === 200 ? al : null;
    } catch (err) {
        console.log('The ' + err);
        return err;

    }
}


export const addBlogServer = async (data) => {
    try {
        const res = await serverapi.post(`/admin/blog`, data);
        if (res.status === 201) return res;

    } catch (err) {
        console.log('The Err' + err);
        return err;

    }
}

export const getBlog = async (page = 1, limit = 6) => {
    try {
        const res = await serverapi.get(`/admin/blog/${page}/${limit}`);
        // const res = await serverapi.get(`/admin/news`);
        // console.log(res.data.msg);
        return res.status === 200 ? res : null;
    } catch (err) {
        console.log('The ' + err);
        return err;

    }
}
export const deleteBlog = async (id) => {
    try {
        // const res = await serverapi.get(`/admin/news/${page}/${limit}`);
        const res = await serverapi.delete(`/admin/blog/remove/${id}`);
        if (res.status === 200) {
            alert(res.data.msg);
        }
    } catch (err) {
        console.log('The ' + err);
        return err;
    }
}
export const updateBlog = async (id, file, data) => {
    try {
        const res = await serverapi.put(`/admin/blog/edit/${id}/${file}`, data);
        if (res.status === 201) return res;

    } catch (err) {
        console.log('The Err' + err);
        return err;

    }
}
export const event = async (data) => {
    try {
        // const res = await serverapi.post('/admin/sermon', {
        //     ...data
        // });
        const res = await serverapi.post('/admin/event', data);
        // console.log(res);
        // res.status === 201 ? alert(res.data.msg) : null;
        return res;
    } catch (err) {
        // console.log('The '+ err);
        return err;

    }
}
export const getEvent = async (page, limit) => {
    try {
        const res = await serverapi.get(`/admin/event/${page}/${limit}`);
        return res.status === 200 ? res : null;
    } catch (err) {
        // console.log('The '+ err);
        return err;

    }
}
export const deleteEvent = async (id) => {
    try {
        const res = await serverapi.delete(`/admin/event/remove/${id}`);
        if (res.status === 200) {
            alert(res.data.msg);
        }
        // return res.status === 200 ? res : null;
    } catch (err) {
        // console.log('The '+ err);
        return err;

    }
}
export const updateEvent = async (id, file, data) => {
    try {
        const res = await serverapi.patch(`/admin/event/edit/${id}/${file}`, data);
        // console.log(res);
        if (res.status === 201) {
            alert(res.data.msg);
        }
        // return res.status === 200 ? res : null;
    } catch (err) {
        // console.log('The '+ err);
        return err;

    }
}
export const ministry = async (data) => {
    try {
        const res = await serverapi.post('/admin/ministry', data);
        res.status === 201 ? alert(res.data.msg) : null;
        return res;
    } catch (err) {
        // console.log('The '+ err);
        return err;

    }
}
export const getMinistrys = async (page, limit = 6) => {
    try {
        const res = await serverapi.get(`/admin/${page}/${limit}/ministry`);
        // res.status === 200 ? res : null;
        return res.status === 200 ? res : null;
        // console.log(res)
        // return res;
    } catch (err) {
        // console.log('The '+ err);
        return err;

    }
}
export const deleteMinistry = async (id, file) => {
    try {
        const res = await serverapi.delete(`/admin/${id}/${file}/ministry`);
        // res.status === 200 ? res : null;
        // console.log("Res",res)
        // return res.status === 200 ? res : null;
        // return res.status === 200 ? alert(res.data.msg) : null;
        res.status === 200 ? alert(res.data.msg) : null;
        // return res;
    } catch (err) {
        // console.log('The '+ err);
        return err;

    }
}
export const gallery = async (data) => {
    try {
        const res = await serverapi.post('/admin/gallery', data);
        res.status === 201 ? alert(res.data.msg) : null;
        return res;
    } catch (err) {
        return err;

    }
}
export const galleryGetData = async (page, limit) => {
    try {
        const res = await serverapi.get(`/admin/gallerys/photos/${page}/${limit}`);
        return res;
    } catch (err) {
        return err;

    }
}
//http://localhost:2000/api/admin/gallerys/photos
export const carasouelsAdd = async (data) => {
    try {
        const res = await serverapi.post('/admin/carasouel', data);
        res.status === 201 ? alert(res.data.msg) : null;
        return res;
    } catch (err) {
        // console.log('The '+ err);
        return err;

    }
}

export const getCarasouelServer = () => {
    const [carasouel, setCarasouel] = useState([]);
    const getCarasoulData = async () => {
        try {
            const res = await serverapi.get('/admin/carasouels');
            res.status === 200 ? setCarasouel(res.data.msg) : null
            return carasouel
        } catch (err) {
            return err;
        }
    }
    useEffect(() => {
        getCarasoulData();
    }, [])
    return carasouel
}

export const deleteCarasouel = async (id) => {
    try {
        const res = await serverapi.delete('/admin/carasouel/remove/' + id);
        res.status === 200 ? alert(res.data.msg) : null;
        return res
    } catch (err) {
        return err;
    }
}

export const updateCarasouel = async () => {
    try {
        const res = await serverapi.delete('/admin/carasouel/remove/' + id);
        res.status === 200 ? alert(res.data.msg) : null;
        return res
    } catch (err) {
        return err;
    }
}



export const product = async (data) => {
    try {
        const res = await serverapi.post('/admin/product', data);
        return res;
        // res.status === 201 ? alert(res.data.msg) : null;
    } catch (err) {
        return err;

    }
}
export const deleteProduct = async (id, file) => {
    try {
        const res = await serverapi.delete(`/admin/product/remove/${id}/${file}`);
        // console.log(res);
        if (res.status === 200)
            alert(res.data.msg)
        // return res.status === 200 ? alert(res.data.msg) : null;
        // return res;
        // res.status === 201 ? alert(res.data.msg) : null;
    } catch (err) {
        return err;

    }
}
export const getProduct = async (page, limit) => {
    try {
        const res = await serverapi.get(`/admin/product/${page}/${limit}`);
        // console.log(res);
        return res.status === 200 ? res : null;
        // return res;
        // res.status === 201 ? alert(res.data.msg) : null;
    } catch (err) {
        return err;

    }
}

export const updateProduct = async (id, fileName, data) => {
    try {
        const res = await serverapi.patch(`/admin/product/edit/${id}/${fileName}`, data);
        res.status === 201 ? alert(res.data.msg) : null;
        return res;
    } catch (err) {
        return err;
    }
}
export const review = async (id, data) => {
    try {
        const res = await serverapi.post('/product/review/' + id, data);
        // res.status === 201 ? alert(res.data.msg) : alert(data.msg.message);
        if (res.status) alert(res.data.msg);
        // res.status === 201 ? alert(res.data.msg) : null;
        // console.log(res);
        return res;
    } catch (err) {
        // console.log('The '+ err);
        return err;

    }
}
export const getReviews = async () => {
    try {
        const res = await serverapi.get('/product/reviews');
        // console.log(res.data);
        return res;
    } catch (err) {
        // console.log('The '+ err);
        return err;

    }
}
export const deleteProd = async (id) => {
    const res = await serverapi.delete('/donate/remove/' + id);
    return res;

}
export const donate = async (data) => {
    // console.log(data);
    try {
        // const res = await serverapi.post('/admin/sermon', {
        //     ...data
        // });
        const res = await serverapi.post('/donate', data);
        res.status === 201 ? alert(res.data.msg) : alert(data.msg.message);
        return res;
    } catch (err) {
        // console.log('The '+ err);
        return err;

    }
}
export const donateDataGet = async (limit) => {
    try {
        return await serverapi.get('/donate/' + limit);
    } catch (err) {
        return err;
    }
}

export const commentPost = async (data, id) => {
    try {
        // const res = await serverapi.post('/admin/sermon/comment', data);
        const res = await serverapi.post(`/admin/sermon/comment/${id}`, data);
        return res
    } catch (err) {
        console.log(err);
    }
}


export const sermonReviews = async (id, data) => {
    try {
        // const res = await serverapi.post(`/admin/sermon/view/${id}`, data);
        await serverapi.post(`/admin/sermon/view/${id}`, data);
        // return res;
        // console.log(res);
        // return res.status === 201 ? res : null;
    } catch (err) {
        console.log("The Err" + err);
    }

}
// useEffect(()=>{
//     getSlider()
// },[]);