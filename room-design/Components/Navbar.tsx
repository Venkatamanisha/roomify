import React, { useState, useEffect } from 'react';
import { Package, LogOut, User as UserIcon } from "lucide-react";
import Button from "./ui/Button";
import {useNavigate, Link, useOutletContext} from "react-router";
import {SignIn, SignOut} from "../lib/puter.action";

const Navbar = () => {
    const {IsSignedIn,userName,signOut,signIn } = useOutletContext<AuthContext>();
    const handleAuthClick = async()=>{
        if(IsSignedIn){
            try{
                await signOut();

            }
            catch(e){
               console.error(`signout failed,${e}`);
            }
            return;
        }
        try{
            await signIn();

        }
        catch(e){
            console.error(`signin failed,${e}`);
        }

    };



    return (
        <header className="navbar">
          <nav className="inner">
              <div className="left flex items-center space-x-4 md:space-x-8">
                  <Link to="/" className="flex items-center space-x-2 shrink-0">
                      <div className="brand">
                          <Package className="logo"></Package>
                         <span className="name">Roomify</span>
                      </div>
                  </Link>
                  <ul className="links hidden lg:flex">
                      <a href="#">Product</a>
                    <a href="#">Pricing</a>
                      <a href="#">Community</a>
                     <a href="#">Enterprise</a>
                  </ul>
              </div>
              <div className="actions">
                  {IsSignedIn ?(
                      <>
                          <span className="greeting">
                              {userName ? `Hi,${userName}` : 'Signed In'}
                          </span>
                          <Button size = "sm" onClick={handleAuthClick} className="btn">Logout</Button>
                      </>
                  ):(
                      <>
                      <Button size = "sm"  variant = "ghost"
                              onClick={handleAuthClick} className="flex items-center space-x-2">
                          <UserIcon size={16} />
                          <span>Login</span>
                      </Button>
                      <a href="#upload" className="cta">Get Started</a>
                      </>
                  )}
              </div>
          </nav>
        </header>
    );
};

export default Navbar;