import React from 'react';
import Link from 'next/link';

const notFoundPage = () => {
    return (
        <div className='h-screen bg-purple-100 flex flex-col items-center justify-center font-bold text-5xl text-black'>
           The page is not found!
           <Link href={'/'}><button className='btn btn-primary'>Back to Home</button></Link>
        </div>
    );
};

export default notFoundPage;