import React from 'react';
import Hero from '../../components/Hero';
import InventoryCard from '../../components/InventoryCard';
import Inventory from '../../components/Inventory';
import Services from '../../components/Services';
import Stats from '../../components/Stats';

const Home = () => {
    return (
        <div>
           <Hero></Hero>
           <Stats></Stats>
           <Inventory></Inventory>
            <Services></Services>
         
        </div>
    );
};

export default Home;