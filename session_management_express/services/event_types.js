const EventType = require('../models/EventType');
const Event = require('../models/Event');


const getUserEvents = async(userId) => {
    const filters = {}
    filters.$or = [
            { user: userId },
            { manager: userId }
        ]


    const events = await Event.find(filters);

    return events

}



const getUserEventTypes = async(userId) => {

    const events = await getUserEvents(userId);

    // --- user = TypeAttende ---
    const types = []
    events.forEach(event => {
        if(event.event_type){
            types.push(event.event_type.toString())
        }
    });

    // --- user = TypeOwner ---
    const typesMine = await EventType.find({owner:userId});
    typesMine.forEach(type => {
        types.push(type._id.toString())
    })

    const setTypes = new Set(types);
    console.log('📌 Events found for user:', types.length);

    return setTypes;

}


module.exports = {
    getUserEvents,
    getUserEventTypes,
}