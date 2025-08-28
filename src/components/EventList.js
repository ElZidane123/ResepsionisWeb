import React from 'react';

const EventList = ({ events }) => {
    const sortedEvents = events.sort((a, b) => new Date(a.date) - new Date(b.date));

    if (sortedEvents.length === 0) {
        return (
            <div className="mt-8 bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-6">Daftar Acara Bulan Ini</h3>
                <p className="text-gray-500 text-center py-8">Tidak ada acara di bulan ini</p>
            </div>
        );
    }

    return (
        <div className="mt-8 bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-6">Daftar Acara Bulan Ini</h3>
            <div id="event-list" className="space-y-4">
                {sortedEvents.map(event => {
                    const eventDate = new Date(event.date);
                    const options = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' };
                    const formattedDate = eventDate.toLocaleDateString('id-ID', options);
                    return (
                        <div key={event.id} className="flex items-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                            <div className="flex-shrink-0 w-16 h-16 bg-blue-100 rounded-lg flex flex-col items-center justify-center mr-4">
                                <div className="text-2xl font-bold text-blue-700">{eventDate.getDate()}</div>
                                <div className="text-xs text-blue-600">{eventDate.toLocaleDateString('id-ID', { month: 'short' })}</div>
                            </div>
                            <div className="flex-grow">
                                <h4 className="font-semibold text-gray-800">{event.title}</h4>
                                <p className="text-sm text-gray-600">{formattedDate} • {event.time}</p>
                                <p className="text-sm text-gray-500 mt-1">{event.location}</p>
                            </div>
                            <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
                                {event.category}
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default EventList;