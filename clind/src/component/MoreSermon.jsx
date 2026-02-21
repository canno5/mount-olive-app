import React from 'react'

export const MoreSermon = ({ title, img, date }) => {
    // console.log(date.at(-1));
    // console.log(date.at(-2));
    let curDate = date.at(-2)+date.at(-1);
    let month = date.at(-5) + date.at(-4);
    // let since = date.slice(0,4);
    let since = date.substring(0,4);
    // console.log(curDate);
    // console.log(month);
    // console.log(since);
    // let month = date.at(-4) + date.at(-5)
    // console.log(dates);  
    // console.log(date[0]);
    // console.log(date.at(-4) + date.at(-5));
    // March 12, 2024
    function dataPrint() {
        let months = ["January", "Feburay", "March", "April", "May", "June", "July", "August", "September", "November", "December"]
        
        return `${months[month]} ${date}, ${since}`
    }
    dataPrint();
    return (
        <ul style={{ borderBottom: "1px solid #ccc" }}>
            <li>
                <a href="#">
                    <span><img src={`/images/${!img ? 'default_placeholder.png' : img }`} alt="" width="88" height="53" /></span>
                    <div className="uri-popular">
                        <h4 className="text-dark">{title}</h4>
                        <span className="entry-meta-popular">
                            <span className="posted-on">
                                {date}
                            </span>
                        </span>
                    </div>
                </a>
            </li>
        </ul>
    )
}
