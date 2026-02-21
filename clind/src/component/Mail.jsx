import React from 'react'
import { MailInfo } from './MailInfo'
import { MailInpuBox } from './MailInpuBox'
const Mail = () => {
    return (
        <>
            <div className="mail-bg">
                <div className="mail-wid">
                    <div className="mom-mail-box">
                        <MailInfo />
                        <div className='underline'></div>
                        <MailInpuBox />
                    </div>
                </div>
            </div>
        </>
    )
}
export default Mail;