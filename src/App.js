import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Calendar from './components/Calendar';
import EventDetails from './components/EventDetails';
import EventList from './components/EventList';
import './index.css';

const events = [
    {
        id: 1,
        title: "Penerimaan Siswa Baru",
        date: "2025-08-16",
        time: "08:00 - 12:00",
        location: "Aula Utama",
        description: "Sesi orientasi dan pendaftaran untuk siswa baru tahun ajaran 2024/2025.",
        category: "Administrasi",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZnUYEBsw0DcPo3DjUDP4yNZvAifBxpjngXA&s"
    },
    {
        id: 2,
        title: "Upacara Bendera",
        date: "2025-08-18",
        time: "07:00 - 08:00",
        location: "Lapangan Sekolah",
        description: "Upacara bendera hari Senin dengan tema 'Semangat Belajar di Tahun Baru'.",
        category: "Upacara",
        image: "https://placehold.co/400x200"
    },
    {
        id: 3,
        title: "Workshop Guru",
        date: "2025-08-26",
        time: "13:00 - 16:00",
        location: "Ruang Guru",
        description: "Pelatihan metode pembelajaran kreatif untuk para guru.",
        category: "Pengembangan",
        image: "https://placehold.co/400x200"
    },
    {
        id: 4,
        title: "Lomba 17 Agustus",
        date: "2025-09-25",
        time: "08:00 - 15:00",
        location: "Seluruh Area Sekolah",
        description: "Berbagai perlombaan dalam rangka memperingati Hari Kemerdekaan.",
        category: "Acara",
        image: "https://placehold.co/400x200"
    },
    {
        id: 5,
        title: "Rapat Orang Tua",
        date: "2025-09-28",
        time: "09:00 - 12:00",
        location: "Ruang Pertemuan",
        description: "Pertemuan orang tua murid dengan wali kelas untuk membahas program semester.",
        category: "Pertemuan",
        image: "https://placehold.co/400x200"
    },
    {
        id: 6,
        title: "Ujian Tengah Semester",
        date: "2025-10-07",
        time: "08:00 - 15:00",
        location: "Ruang Kelas",
        description: "Pelaksanaan Ujian Tengah Semester untuk semua jurusan.",
        category: "Akademik",
        image: "https://placehold.co/400x200"
    },
    {
        id: 7,
        title: "Festival Olahraga Sekolah",
        date: "2025-10-14",
        time: "08:00 - 16:00",
        location: "Lapangan Sekolah",
        description: "Kompetisi olahraga antar-kelas termasuk sepak bola, basket, dan bulu tangkis.",
        category: "Acara",
        image: "https://placehold.co/400x200"
    },
    {
        id: 8,
        title: "Kunjungan Industri",
        date: "2025-10-21",
        time: "07:00 - 17:00",
        location: "Pabrik Garmen Jaya",
        description: "Kunjungan siswa jurusan Tata Busana ke pabrik untuk melihat proses produksi.",
        category: "Edukasi",
        image: "https://placehold.co/400x200"
    },
    {
        id: 9,
        title: "Peringatan Hari Sumpah Pemuda",
        date: "2025-10-28",
        time: "07:00 - 09:00",
        location: "Lapangan Sekolah",
        description: "Upacara bendera dan pertunjukan seni dalam rangka Hari Sumpah Pemuda.",
        category: "Upacara",
        image: "https://placehold.co/400x200"
    },
    {
        id: 10,
        title: "Pelatihan IT Dasar",
        date: "2025-11-05",
        time: "09:00 - 12:00",
        location: "Laboratorium Komputer",
        description: "Pelatihan dasar-dasar penggunaan software dan hardware untuk siswa baru.",
        category: "Pelatihan",
        image: "https://placehold.co/400x200"
    },
    {
        id: 11,
        title: "Pentas Seni Akhir Tahun",
        date: "2025-11-20",
        time: "18:00 - 22:00",
        location: "Aula Sekolah",
        description: "Panggung pertunjukan seni dari siswa-siswi SMK Telkom Malang.",
        category: "Acara",
        image: "https://placehold.co/400x200"
    },
    {
        id: 12,
        title: "Rapat Kenaikan Kelas",
        date: "2025-11-25",
        time: "10:00 - 14:00",
        location: "Ruang Guru",
        description: "Rapat dewan guru untuk menentukan kelulusan dan kenaikan kelas siswa.",
        category: "Administrasi",
        image: "https://placehold.co/400x200"
    }
];

function App() {
    const today = new Date();
    const [currentDate, setCurrentDate] = useState(today);
    const [selectedEvents, setSelectedEvents] = useState([]);

    const currentMonth = currentDate.getMonth();
    const currentYear = currentDate.getFullYear();
    const currentMonthEvents = events.filter(event => {
        const eventDate = new Date(event.date);
        return eventDate.getMonth() === currentMonth && eventDate.getFullYear() === currentYear;
    });

    const upcomingEvents = currentMonthEvents.filter(event => new Date(event.date) >= new Date());

    const handleDateClick = (dateStr) => {
        const dayEvents = events.filter(event => event.date === dateStr);
        setSelectedEvents(dayEvents);
    };

    const handleMonthChange = (direction) => {
        let newDate = new Date(currentDate);
        if (direction === 'prev') {
            newDate.setMonth(currentMonth - 1);
        } else {
            newDate.setMonth(currentMonth + 1);
        }
        setCurrentDate(newDate);
        setSelectedEvents([]);
    };

    return (
        <body className="bg-gray-50 min-h-screen">
            <Header />
            <main className="container mx-auto px-6 py-8">
                <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                    <div className="grid grid-cols-1 lg:grid-cols-3">
                        <div className="lg:col-span-2 p-6 border-r border-gray-200">
                            <Calendar
                                currentDate={currentDate}
                                events={events}
                                onDateClick={handleDateClick}
                                onMonthChange={handleMonthChange}
                            />
                        </div>
                        <div className="p-6 bg-gray-50">
                            <EventDetails events={selectedEvents} />
                            <div className="mt-8 pt-6 border-t border-gray-200">
                                <h4 className="font-semibold text-gray-700 mb-4">Statistik Bulan Ini</h4>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="bg-white p-3 rounded-lg shadow-sm text-center">
                                        <div className="text-2xl font-bold text-blue-600">{currentMonthEvents.length}</div>
                                        <div className="text-sm text-gray-600">Total Acara</div>
                                    </div>
                                    <div className="bg-white p-3 rounded-lg shadow-sm text-center">
                                        <div className="text-2xl font-bold text-green-600">{upcomingEvents.length}</div>
                                        <div className="text-sm text-gray-600">Akan Datang</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <EventList events={currentMonthEvents} />
            </main>
        </body>
    );
}

export default App;