import React from 'react'

export default function Footer({user}) {
    const date = new Date().getFullYear()
  return (
    <footer className='px-8 py-8 bg-blue-900'>
        <div className="flex *: items-center justify-between">
            <h3 className='text-base md:text-2xl font-semibold text-white cursor-pointer'>HannyB Blog</h3>
            <p className='text-center text-white'> &copy; {date}</p>
            <div className="flex justify-between  items-center">
                <a href="" className='text-white'>Terms and Conditions</a>
            </div>
           
        </div>
       
    </footer>
  )
}
