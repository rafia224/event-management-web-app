const eventList = document.getElementById("eventList");
const eventForm = document.getElementById("eventForm");
const warning = document.getElementById("warning");
const searchInput = document.getElementById("searchInput");

let events = [

{
    name:"Web Development Workshop",
    date:"2026-06-20",
    description:"Learn modern web development."
},

{
    name:"AI Conference",
    date:"2026-07-15",
    description:"Latest trends in Artificial Intelligence."
},

{
    name:"Tech Meetup",
    date:"2025-05-10",
    description:"Networking with professionals."
}

];

function displayEvents(data = events){

    eventList.innerHTML = "";

    data.forEach((event,index)=>{

        const today = new Date();
        const eventDate = new Date(event.date);

        const card = document.createElement("div");

        card.classList.add("event-card");

        if(eventDate < today){
            card.classList.add("past");
        }
        else{
            card.classList.add("upcoming");
        }

        card.innerHTML = `
            <h3>${event.name}</h3>
            <p><strong>Date:</strong> ${event.date}</p>
            <p>${event.description}</p>

            <button class="delete-btn"
                onclick="deleteEvent(${index})">
                Delete
            </button>
        `;

        eventList.appendChild(card);
    });
}

function deleteEvent(index){

    events.splice(index,1);

    displayEvents();
}

eventForm.addEventListener("submit",(e)=>{

    e.preventDefault();

    const name =
        document.getElementById("eventName").value;

    const date =
        document.getElementById("eventDate").value;

    const description =
        document.getElementById("eventDescription").value;

    if(!name || !date || !description){

        warning.textContent =
        "All fields are required.";

        return;
    }

    warning.textContent = "";

    events.push({
        name,
        date,
        description
    });

    events.sort((a,b)=>
        new Date(a.date)-new Date(b.date)
    );

    displayEvents();

    eventForm.reset();
});

searchInput.addEventListener("keyup",()=>{

    const value =
    searchInput.value.toLowerCase();

    const filteredEvents = events.filter(event=>

        event.name.toLowerCase().includes(value)
        ||
        event.date.includes(value)
    );

    displayEvents(filteredEvents);
});

events.sort((a,b)=>
new Date(a.date)-new Date(b.date)
);

displayEvents();