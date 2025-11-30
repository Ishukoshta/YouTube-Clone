import React, { useEffect, useState } from 'react'
import './Recommended.css'
import thumb1 from '../../assets/thumbnail1.png'
import thumb2 from '../../assets/thumbnail2.png'
import thumb3 from '../../assets/thumbnail3.png'
import thumb4 from '../../assets/thumbnail4.png'
import thumb5 from '../../assets/thumbnail5.png'
import thumb6 from '../../assets/thumbnail6.png'
import thumb7 from '../../assets/thumbnail7.png'
import thumb8 from '../../assets/thumbnail8.png'
import { API_KEY, value_converter} from '../../Data'
import { Link } from 'react-router-dom'
const Recommended = ({ categoryId }) => {

    const [apidata, setApidata] = useState([])
    const fetchData = async () => {
        const realtedVideo_url = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&chart=mostPopular&maxResults=50&regionCode=US&videoCategoryId=${categoryId}&key=${API_KEY}`
        await fetch(realtedVideo_url).then(res => res.json()).then(data => setApidata(data.items))
    }

    useEffect(() => {
        fetchData();
    }, [])
    return (
        <div className='recommended'>
            {apidata.map((item, index) => {
                return (
                    <Link to={`/video/${item.snippet.categoryId}/${item.id}`} key={index} className="side-v-list">
                        <img src={item.snippet.thumbnails.medium.url} alt="" />
                        <div className="vid-info">
                            <h4>{item.snippet.title}</h4>
                            <p>{item.snippet.channelTitle}</p>
                            <p>{value_converter(item.statistics.viewCount)} Views</p>
                        </div>
                    </Link>
                )
            })}

        </div>
    )
}

export default Recommended