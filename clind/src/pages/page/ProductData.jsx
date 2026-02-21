import React from 'react'
import { MdDelete, MdEdit, MdFileOpen } from 'react-icons/md'
import { useNavigate } from 'react-router-dom'
import { deleteProduct } from '../../api/serverapi';


export const ProductData = ({ id, title, status, quantity, price, catagory, update, img }) => {
    const navigate  = useNavigate();
    const removeProduct = (id)=>{
        deleteProduct(id, img)
    }
    // console.log(img);
    return <tr key={id}>
        <td>{id}</td>
        <td>{title}</td>
        <td>{status}</td>
        <td>{quantity}</td>
        <td>{price}</td>
        <td>{catagory}</td>
        <td>{update}</td>
        <td>
            <div className='icon'>
                <button onClick={() => navigate(`/admin/product/detail/${id}`)}><MdFileOpen /></button>
                {/* <button onClick={() => deleteSermon(id)}><MdDelete /></button> */}
                <button onClick={() => removeProduct(id)}><MdDelete /></button>
                {/* <button onClick={() => navigate('/admin/sermon/edit/' + id)}><MdEdit /></button> */}
                <button onClick={() => navigate('/admin/product/edit/' + id)}><MdEdit /></button>
            </div>
        </td>
    </tr>
} 