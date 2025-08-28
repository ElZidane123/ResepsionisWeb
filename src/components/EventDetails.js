import React from 'react';

const EventDetails = ({ events }) => {
    if (events.length === 0) {
        return (
            <div id="event-details" className="space-y-6">
                <div className="text-center py-12 text-gray-500">
                    <i className="fas fa-calendar-alt text-4xl mb-4 text-gray-300"></i>
                    <p>Pilih tanggal untuk melihat detail acara</p>
                </div>
            </div>
        );
    }

    return (
        <div id="event-details" className="space-y-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-6">Detail Acara</h3>
            {events.map(event => (
                <div key={event.id} className="bg-white p-4 rounded-lg shadow-sm">
                    <div className="flex items-start justify-between mb-3">
                        <h4 className="font-semibold text-lg text-blue-700">{event.title}</h4>
                        <span className="px-2 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
                            {event.category}
                        </span>
                    </div>
                    <div className="space-y-2 text-sm text-gray-600">
                        <div className="flex items-center">
                            <i className="fas fa-clock text-blue-500 mr-2"></i>
                            <span>{event.time}</span>
                        </div>
                        <div className="flex items-center">
                            <i className="fas fa-map-marker-alt text-blue-500 mr-2"></i>
                            <span>{event.location}</span>
                        </div>
                    </div>
                    <p className="mt-3 text-gray-700 text-sm">{event.description}</p>
                    <div className="mt-4">
                        <img
                            src={event.image}
                            alt={event.title}
                            className="w-full h-32 object-cover rounded-lg"
                            onError={(e) => (e.target.style.display = 'none')}
                        />
                    </div>
                </div>
            ))}
        </div>
    );
};

export default EventDetails;