import React from 'react';
import Container from './Container';
import { Link, NavLink } from 'react-router';
import logo from '../assets/logo.png';
import gitImage from '../assets/githublogo.png';

const Navbar = () => {
  return (
    <div className="navbar bg-base-100 shadow-sm lg:px-[80px]">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {' '}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{' '}
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            <li>
              <NavLink to="/">Home</NavLink>
            </li>
            <li>
              <NavLink to="/apps">Apps</NavLink>
            </li>
            <li>
              <NavLink to="/installation">Installation</NavLink>
            </li>
          </ul>
        </div>
        <Link
          to="/"
          className=" font-extrabold text-xl text-transparent bg-clip-text bg-gradient-to-tr from-[#632ee3] to-[#9f62f2] flex items-center gap-1.5"
        >
          <img
            className="w-[30px] hidden md:block lg:block"
            src={logo}
            alt=""
          />
          NexaStore
        </Link>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 font-bold text-[16px]">
          <li>
            <NavLink to="/" className="link link-hover">
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/apps" className="link link-hover">
              APPs
            </NavLink>
          </li>
          <li>
            <NavLink to="/installation" className="link link-hover">
              Installation
            </NavLink>
          </li>
        </ul>
      </div>
      <div className="navbar-end">
        <Link
          to="https://github.com/wp-shuvo"
          className="btn bg-[linear-gradient(125.07deg,rgba(99,46,227,1),rgba(159,98,242,1)100%)] text-white font-bold"
        >
          <img src={gitImage} alt="" /> Contribute
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
