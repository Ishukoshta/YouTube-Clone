import React, { useState } from 'react'
import './PlayVideo.css'
import like from '../../assets/like.png'
import dislike from '../../assets/dislike.png'
import share from '../../assets/share.png'
import save from '../../assets/save.png'
import { useEffect } from 'react'
import { API_KEY, value_converter } from '../../Data'
import moment from 'moment'
import { useParams } from 'react-router-dom'

const PlayVideo = () => {
    const { videoId } = useParams();

    const [apidata, setApidata] = useState(null);
    const [channeldata, setchanneldata] = useState(null);
    const [commentData, setCommentData] = useState([]);

    const fectvideoData = async () => {
        //Fetching Videos Data
        const video_details_url = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&id=${videoId}&key=${API_KEY}`

        await fetch(video_details_url).then(response => response.json()).then(data => setApidata(data.items[0]))
    }

    const fetchOtherData = async () => {
        //Fetching Channel Data
        const channelData_url = `https://youtube.googleapis.com/youtube/v3/channels?part=snippet%2CcontentDetails%2Cstatistics&id=${apidata.snippet.channelId}&key=${API_KEY}`

        await fetch(channelData_url).then(response => response.json()).then(data => setchanneldata(data.items[0]))
    }
    const fetchCommentData = async () => {
        //Fetching Comment Data
        // const commentData_url = `https://youtube.googleapis.com/youtube/v3/commentThreads?part=snippet%2Creplies&maxResults=50&videoId=${videoId}&key=${API_KEY}`
        const commentData_url = `https://youtube.googleapis.com/youtube/v3/commentThreads?part=snippet%2Creplies&videoId=${videoId}&key=${API_KEY}`

        await fetch(commentData_url).then(response => response.json()).then(data => setCommentData(data.items))
    }

    useEffect(() => {
        fectvideoData();
    }, [videoId])

    useEffect(() => {
        fetchOtherData();
    }, [apidata])

    useEffect(() => {
        fetchCommentData();
    }, [apidata])


    return (
        <div className='play-video'>
            {/* <video src={video1} controls autoPlay muted></video> */}
            <iframe src={`https://www.youtube.com/embed/${videoId}?autoplay=1`} frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
            <h3>{apidata ? apidata.snippet.title : "Title"}</h3>
            <div className="play-video-info">
                <p>{apidata ? value_converter(apidata.statistics.viewCount) : "16K"} &bull; {apidata ? (moment(apidata.snippet.publishedAt).fromNow()) : ""}</p>
                <div>
                    <span><img src={like} alt="" />{apidata ? value_converter(apidata.statistics.likeCount) : ""}</span>
                    <span><img src={dislike} alt="" /></span>
                    <span><img src={share} alt="" />Share</span>
                    <span><img src={save} alt="" />Save</span>
                </div>
            </div>
            <hr />
            <div className="publisher">
                <img src={channeldata ? channeldata.snippet.thumbnails.default.url : ""} alt="" />
                <div>
                    <p>{apidata ? apidata.snippet.channelTitle : "Channel Title"}</p>
                    <span>{channeldata ? value_converter(channeldata.statistics.subscriberCount) : "1M"}</span>
                </div>
                <button>Subscribe</button>
            </div>
            <div className="vid-description">
                <p>{apidata ? apidata.snippet.description.slice(0, 200) : "Description"}</p>
                <hr />
                <h4>{apidata ? value_converter(apidata.statistics.commentCount) : 100} Comments</h4>
                {commentData.map((item,index) => {
                    return (
                        <div key={index} className="comment">
                            <img src={item.snippet.topLevelComment.snippet.authorProfileImageUrl} alt="" />
                            <div>
                                <h3>{item.snippet.topLevelComment.snippet.authorDisplayName} <span>{moment(item.snippet.topLevelComment.snippet.publishedAt).fromNow()}</span></h3>
                                <p>{item.snippet.topLevelComment.snippet.textDisplay}</p>
                                <div className="comment-action">
                                    <img src={like} alt="" />
                                    <span>{value_converter(item.snippet.topLevelComment.snippet.likeCount)}</span>
                                    <img src={dislike} alt="" />
                                </div>
                            </div>
                        </div>
                    )
                })}


            </div>
        </div>
    )
}

export default PlayVideo
