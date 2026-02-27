const renderEvents = async () => {
    const response = await fetch('/events');
    const data = await response.json();

    const mainContent = document.getElementById('main-content');

    if (data){

        data.map(event => {
            const card = document.createElement('div');
            card.classList.add('card');

            const topContainer = document.createElement('div');
            topContainer.classList.add('top-container');

            const bottomContainer = document.createElement('div');
            bottomContainer.classList.add('bottom-container');


            const eventName = document.createElement('h3');
            eventName.textContent = event.event_name;
            topContainer.appendChild(eventName);

            const eventArtists = document.createElement('p')
            eventArtists.textContent = `Artists: ${event.artists}`
            bottomContainer.appendChild(eventArtists)

            const eventDate = document.createElement('p')
            eventDate.textContent = `Date: ${event.date}`
            bottomContainer.appendChild(eventDate)

            const eventTime = document.createElement('p')
            eventTime.textContent = `Time: ${event.time}`
            bottomContainer.appendChild(eventTime)

            const eventVenue = document.createElement('p')
            eventVenue.textContent = `Venue: ${event.venue}`
            bottomContainer.appendChild(eventVenue)

            const eventGenre = document.createElement('p')
            eventGenre.textContent = `Genre: ${event.genre}`
            bottomContainer.appendChild(eventGenre)

            const eventPrice = document.createElement('p');
            eventPrice.textContent = `Price: ${event.ticket_price}`;
            bottomContainer.appendChild(eventPrice);


            const eventReadMore = document.createElement('a');
            eventReadMore.setAttribute('role', 'button');
            eventReadMore.textContent = 'Read More >';
            eventReadMore.href = `/events/${event.id}`;
            bottomContainer.appendChild(eventReadMore);

            card.appendChild(topContainer);
            card.appendChild(bottomContainer);

            mainContent.appendChild(card);
        });

    }else{
        const message = document.createElement('h2');
        message.textContent = 'No events Available :c';
        mainContent.appendChild(message);
    }
}

const requestedURL = window.location.href.split('/').pop();

if (requestedURL){
    window.location.href = '../404.html'
}else{
    renderEvents();
}

