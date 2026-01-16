import React from 'react';
import { MessageCircle } from 'lucide-react';

const FloatingChat = () => {
    return (
        <a href="#" className="fixed bottom-8 right-8 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform z-50 flex items-center justify-center">
            <MessageCircle className="w-6 h-6" strokeWidth={1.5} />
        </a>
    );
};

export default FloatingChat;
