import React, { useEffect, useState } from 'react'
import { AboutInfo } from './AboutInfo'
import AboutImg from './AboutImg'
import { useProfile } from '../hook/useProfile';

export const AboutPastor = () => {
    // let profiles = useProfile();
    let {profile} = useProfile(1,6);
    console.log(profile)
    const [profileOb, setProfileObj] = useState({})
    // console.log("obj", profileOb)
    let obj =  profile.filter(val=> val.name === "Rev Dr Muneer Paras");
    useEffect(()=>{
    setProfileObj(...obj)
    },[profile])
    // console.log("Pro", profile)
    return <section className="background bg-philopy">
        <div className="pr-info container w-75 py-5">
            <div className="row align-items-center">
                <div className="col-8">
                    <AboutInfo desc='"Glory to God! Our site is created to spread the gospel of Christ throughout the world."' smtitle={profileOb?.title} title={profileOb?.name} btntit='More About Pastor' />
                </div>
                <div className="col-4">
                    <AboutImg img={`/images/${!profileOb?.profile ? "defauktplaceholder.png" : profileOb?.profile }`} />
                </div>
            </div>
        </div>
    </section>

}