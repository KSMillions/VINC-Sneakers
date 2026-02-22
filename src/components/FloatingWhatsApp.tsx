import { FC } from 'react';
import { MessageCircle } from 'lucide-react';

const WHATSAPP_NUMBER = "27754537800";

const FloatingWhatsApp: FC = () => {
    const handleClick = () => {
        const message = "Hi VInc Sneakers! I'd like to enquire about your sneaker collection.";
        const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
        window.open(url, '_blank');
    };

    return (
        <button
            onClick={handleClick}
            aria-label="Chat on WhatsApp"
            style={{
                position: 'fixed',
                bottom: '28px',
                right: '28px',
                zIndex: 1000,
                background: '#25D366',
                color: 'white',
                border: 'none',
                borderRadius: '50px',
                padding: '14px 22px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                cursor: 'pointer',
                boxShadow: '0 4px 24px rgba(37,211,102,0.45)',
                fontSize: '14px',
                fontWeight: 600,
                letterSpacing: '0.02em',
                transition: 'transform 0.2s, box-shadow 0.2s',
            }}
            onMouseEnter={e => {
                (e.currentTarget as HTMLButtonElement).style.transform = 'scale(1.06)';
                (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 6px 32px rgba(37,211,102,0.6)';
            }}
            onMouseLeave={e => {
                (e.currentTarget as HTMLButtonElement).style.transform = 'scale(1)';
                (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 4px 24px rgba(37,211,102,0.45)';
            }}
        >
            <MessageCircle size={20} strokeWidth={2.5} />
            Order via WhatsApp
        </button>
    );
};

export default FloatingWhatsApp;
