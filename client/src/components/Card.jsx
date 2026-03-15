import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import './Card.css'

const Card = (props) => { 
    
    const [event, setEvent] = useState({id: 0, name: "", arists: "", date: "", venue: "", price: ""})

    useEffect(() => {
        setEvent({id: props.id, name: props.name, artists: props.artists, date: props.date, venue: props.venue, price: props.price});
    }, [props]);

    return (
        <div className="card">
            <div className='top-container'>
                <h3>{event.name}</h3>
            </div>
            <div className='bottom-container'>     
                <p>{'Artists: ' + event.artists}</p>
                <p>{'Date: ' + event.date}</p>
                <p>{'Venue: ' + event.venue}</p>
                <p>{'Price: ' + event.price}</p>
                <Link to={'/events/' + event.id}><a>Read More →</a></Link>
            </div>
        </div>
    )
}

export default Card