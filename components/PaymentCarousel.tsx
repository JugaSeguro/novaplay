import React from 'react';
import { motion } from 'framer-motion';

const PAYMENT_LOGOS = [
    { name: 'Visa', path: '/assets/payments/visa.svg' },
    { name: 'Mastercard', path: '/assets/payments/mastercard.svg' },
    { name: 'PayPal', path: '/assets/payments/paypal.svg' },
    { name: 'Apple Pay', path: '/assets/payments/apple_pay.svg' },
    { name: 'Google Pay', path: '/assets/payments/google_pay.svg' },
    { name: 'Klarna', path: '/assets/payments/klarna_payment.svg' },
    { name: 'Mercado Pago', path: '/assets/payments/mercado_pago.svg' },
    { name: 'Pix', path: '/assets/payments/pix.svg' },
    { name: 'Nequi', path: '/assets/payments/nequi_colombia.svg' },
    { name: 'Bitcoin', path: '/assets/payments/bitcoin.svg' },
    { name: 'Ethereum', path: '/assets/payments/ethereum.svg' },
    { name: 'USDC', path: '/assets/payments/usd_coin.svg' },
];

const PaymentCarousel: React.FC = () => {
    // Duplicate the list to create a seamless loop
    const displayList = [...PAYMENT_LOGOS, ...PAYMENT_LOGOS, ...PAYMENT_LOGOS];

    return (
        <div className="relative w-full overflow-hidden py-8 bg-slate-900/30 border-y border-white/5 my-6">
            <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-slate-900 to-transparent z-10"></div>
            <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-slate-900 to-transparent z-10"></div>

            <motion.div
                className="flex whitespace-nowrap gap-12 items-center"
                animate={{
                    x: [0, -2400]
                }}
                transition={{
                    duration: 40,
                    repeat: Infinity,
                    ease: "linear"
                }}
            >
                {displayList.map((logo, index) => (
                    <div
                        key={index}
                        className="flex items-center justify-center min-w-[130px] h-14 px-6 bg-white rounded-xl shadow-lg shadow-black/10 hover:scale-105 transition-all duration-300"
                    >
                        <img
                            src={logo.path}
                            alt={logo.name}
                            className="h-full w-auto max-w-[100px] object-contain transition-opacity"
                        />
                    </div>
                ))}
            </motion.div>
        </div>
    );
};

export default PaymentCarousel;
