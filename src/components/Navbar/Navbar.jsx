import React, { useState } from 'react';
import Link from './Link';
import { Menu, X } from 'lucide-react';


const navigationData = [
  {
    "id": 1,
    "name": "Home",
    "path": "/"
  },
  {
    "id": 2,
    "name": "About",
    "path": "/about"
  },
  {
    "id": 3,
    "name": "Services",
    "path": "/services"
  },
  {
    "id": 4,
    "name": "Blog",
    "path": "/blog"
  },
  {
    "id": 5,
    "name": "Contact",
    "path": "/contact"
  }
]


const Navbar = () => {
    const [open, setOpen] = useState(false);

    const links = navigationData.map(route => <Link key={route.id} route={route}></Link>)

    return (
        <nav className='flex justify-between items-center mx-6 mt-2 text-black'>
{/* _________________________________________3-way_____________________________________________ */}
           <span className='flex gap-2' onClick={() => setOpen(!open)}>
                {open ? <X className=' md:hidden'></X> : <Menu className=' md:hidden'></Menu>}

                <ul className={` md:hidden absolute ${open ? 'top-8' : '-top-40'} bg-amber-100`}>
                    {links}
                </ul>

                <h2>My Navbar</h2>
           </span>

           <ul className='md:flex hidden'>
                 {
                    links
                }
           </ul>
{/* _________________________________________2-way_____________________________________________ */}

            {/* <ul className='flex'>
                {
                    navigationData.map(route => <li className='mr-10'><a href="{route.path}">{route.name}</a></li>)
                }
            </ul> */}

{/* _________________________________________1-way_____________________________________________ */}
            {/* <ul className='flex'>
                <li className='mr-10'><a href="/">Home</a></li>
                <li className='mr-10'><a href="/About">About</a></li>
                <li className='mr-10'><a href="/Blog">Blog</a></li>
            </ul> */}

            <button className='btn btn-primary'>Sine In</button>
        </nav>
    );
};

export default Navbar;