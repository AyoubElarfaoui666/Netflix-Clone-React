import React, { useEffect, useState } from 'react'
import './Player.css'
import back_arrow_icon from '../../assets/back_arrow_icon.png'
import { useNavigate, useParams } from 'react-router-dom'

const Player = () => {

const {id}=useParams();
const navigate = useNavigate();
const [apiData, setApiData]=useState({
  name: "",
  key: "",
  published_at: "",
  typeof: ""
})

  const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJiOTgwOGI4MDkyYzg2ZTM4MzhjODFhYzdlNWYzOWE1NyIsIm5iZiI6MTc0OTk3ODU5Ni43ODEsInN1YiI6IjY4NGU4ZGU0OTMzNjBlNWM5ODVjN2NkNiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.9NTrUj4cpx6Yn1Qys4IcSZLTactPJ8yJcsUvChGzCWA'
  }
};

useEffect(()=>{//${id}
  fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
  .then(res => res.json())
  .then(res =>setApiData(res.results[0]))
  .catch(err => console.error(err));
},[])

  return (
    <div className='player'>
      <img src={back_arrow_icon} alt="" onClick={()=>{navigate(-2)}}/>
      <iframe width='90%' height='90%'
      src={`https://www.youtube.com/embed/${apiData.key}`}
      title='trailer' frameBorder='0' allowFullScreen></iframe>
      <div className="player-info">
        <p>{apiData.published_at.slice(0,10)}</p>
        <p>{apiData.name}</p>
        <p>{apiData.type}</p>
      </div>
    </div>
  )
}

export default Player
