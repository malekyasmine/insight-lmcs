import React, { useState } from 'react';
import Navbar1 from '../../compnents/Navbar1/Navbar1';
import ProfileNavbar from '../../compnents/ProfileNavbar/ProfileNavbar';
import ProfileNavbar1 from '../../compnents/ProfileNavbar/ProfileNavbar1';
import ActiviteTDB from '../../compnents/Activite/ActiviteTDB';
import TDBnav from '../../compnents/TDBnav/TDBnav';
import Table6 from '../../compnents/Table/Table6';

const TableauDeBord = () => {
    const[mobileMenu, setMobileMenu] = useState(false);
  return (
    <div>
        <Navbar1 mobileMenu={mobileMenu} setMobileMenu={setMobileMenu}/>
        <ProfileNavbar1 mobileMenu={mobileMenu}/>
        <div className='back'>
        <ActiviteTDB  mobileMenu={mobileMenu}/>
        <TDBnav mobileMenu={mobileMenu} />
        <Table6 mobileMenu={mobileMenu}/>
        </div>
    </div>
  );
};

export default TableauDeBord;