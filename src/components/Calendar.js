import React from 'react';

const Calendar = ({ currentDate, events, onDateClick, onMonthChange }) => {
    const month = currentDate.getMonth();
    const year = currentDate.getFullYear();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDay = firstDay.getDay();

    const monthNames = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
    const calendarDays = [];
    const today = new Date().toDateString();

    for (let i = 0; i < startingDay; i++) {
        calendarDays.push(<div key={`empty-${i}`} className="h-12 bg-gray-50 rounded-lg"></div>);
    }

    for (let day = 1; day <= daysInMonth; day++) {
        const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        const dayEvents = events.filter(event => event.date === dateStr);
        const isToday = today === new Date(year, month, day).toDateString();
        const hasEvent = dayEvents.length > 0;

        const dayClasses = [
            'calendar-day',
            'p-2',
            'rounded-lg',
            'border',
            'text-center',
            isToday ? 'today' : '',
            hasEvent ? 'has-event' : ''
        ].join(' ');

        calendarDays.push(
            <div key={day} className={dayClasses} onClick={() => onDateClick(dateStr)}>
                <div className="font-semibold">{day}</div>
                {hasEvent && <span className="event-indicator"></span>}
            </div>
        );
    }

    return (
        <>
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Kalender</h2>
                <div className="flex items-center space-x-4">
                    <button onClick={() => onMonthChange('prev')} className="p-2 rounded-lg hover:bg-gray-100">
                        <i className="fas fa-chevron-left text-gray-600"></i>
                    </button>
                    <span id="current-month-year" className="text-lg font-semibold">{`${monthNames[month]} ${year}`}</span>
                    <button onClick={() => onMonthChange('next')} className="p-2 rounded-lg hover:bg-gray-100">
                        <i className="fas fa-chevron-right text-gray-600"></i>
                    </button>
                </div>
            </div>
            <div className="grid grid-cols-7 gap-2 mb-4">
                {['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'].map((day, index) => (
                    <div key={index} className={`text-center font-semibold py-2 ${index === 0 || index === 6 ? 'text-red-500' : ''}`}>
                        {day}
                    </div>
                ))}
            </div>
            <div id="calendar-grid" className="grid grid-cols-7 gap-2">
                {calendarDays}
            </div>
        </>
    );
};

export default Calendar;