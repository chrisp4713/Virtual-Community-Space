

import React, {useState, useEffect} from 'react';
import {useParams} from 'react-router-dom'
import './EventDetails.css'

const EventDetails = ({data}) => {

    const [event, setEvent] = useState({id: 0, event_name: "", artists: "", date: "", time: "", venue: "", genre: "", ticket_price: "", description: ""})
    const {id} = useParams()


    useEffect(() => {
        
        const fetchEventById = async () => {
            const response = await fetch(`http://localhost:3001/events/${id}`)
            const result = await response.json()
            setEvent(result)
        }

        fetchEventById()

    }, [data, id]);


    return (
        <div className="EventDetails">
            <main id="event-content" class="event-info">
                <div class="event-details">
                    <h2 id="name">{event.event_name}</h2>
                    <p id="artists">{'Artists: ' + event.artists}</p>
                    <p id="date">{'Date:  ' + event.date}</p>
                    <p id="time">{'Time: ' + event.time}</p>
                    <p id="venue">{'Venue: ' + event.venue}</p>
                    <p id="genre">{'Genre: ' + event.genre}</p>
                    <p id="price">{'Price: ' + event.ticket_price}</p>
                    <p id="description">{event.description}</p>
                </div>
            </main>
        </div>
    )
}

export default EventDetails