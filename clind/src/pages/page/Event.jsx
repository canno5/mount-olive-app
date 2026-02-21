import React from 'react'
import { AdminHeader } from '../../component/header/AdminHeader'
export const Event = () => {
    return (
        <section>
            <div className="d-flex">
                <AdminHeader />
                <div className='event-content'>
                    <h1>Event</h1>
                </div>
            </div>
        </section>
    )
}