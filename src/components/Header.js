import React, { useState, useEffect } from 'react';

const Header = () => {
    const [currentDateTime, setCurrentDateTime] = useState('');

    useEffect(() => {
        const updateDateTime = () => {
            const now = new Date();
            const options = {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            };
            setCurrentDateTime(now.toLocaleDateString('id-ID', options));
        };

        updateDateTime();
        const interval = setInterval(updateDateTime, 60000);
        return () => clearInterval(interval);
    }, []);

    return (
        <header className="bg-red-700 text-white shadow-lg">
            <div className="container mx-auto px-6 py-6">
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center">
                            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLSiiglIRvzC7S6mf--vZBI9JV4n8gKp7IzQ&s" alt="Logo Sekolah XYZ dengan desain modern bergaya perisai biru dan emas" className="w-10 h-10 object-contain" />
                        </div>
                        <div>
                            <h1 className="text-xl font-bold">SMK Telkom Malang</h1>
                            <p className="text-sm opacity-90">Sistem Informasi Kalender Kegiatan Sekolah</p>
                        </div>
                    </div>
                    <div className="text-right">
                        <p className="text-sm">Selamat Datang, Resepsionis</p>
                        <p className="text-xs opacity-90">{currentDateTime}</p>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;