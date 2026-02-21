import React from 'react'
import { AdminDashboard } from '../AdminDashboard'
import { AdminHeader } from '../../component/header/AdminHeader'

export const Admin_Contact = () => {
    return (
        <section>
            <div className="d-flex">
                <AdminHeader />
                <div className='contact-content'>
                    <h1>Contact</h1>
                </div>
            </div>
        </section>
    )
}
