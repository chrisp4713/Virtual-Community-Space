const renderEvent = async () => {
    const requestedID = parseInt(window.location.href.split('/').pop());
    const response = await fetch('/events');
    const data = await response.json();

    const eventContent = document.getElementById('event-content');
    let event;

    if (data){
        event = data.find(event => event.id === requestedID);
        if (event){

            const eventName = document.getElementById('name');
            eventName.textContent = event.event_name;

            const artists = document.getElementById('artists')
            artists.textContent = `Artists: ${event.artists}`

            const date = document.getElementById('date')
            date.textContent = `Date: ${event.date}`

            const time = document.getElementById('time')
            time.textContent = `Time: ${event.time}`

            const venue = document.getElementById('venue')
            venue.textContent = `Venue: ${event.venue}`

            const genre = document.getElementById('genre')
            genre.textContent = `Genre: ${event.genre}`

            const price = document.getElementById('price');
            price.textContent = `Price: ${event.ticket_price}`;


            const description = document.getElementById('description');
            description.textContent = event.description;

            document.title = `Musicle - ${event.event_name}`;

        }else{
            const message = document.createElement('h2');
            message.textContent = 'No events Available :c';
            eventContent.appendChild(message);
        }
    }else{
        const message = document.createElement('h2');
        message.textContent = 'No events Available :c';
        eventContent.appendChild(message);
    }
}

renderEvent();