import React from "react";
import './Home.css'
import Header from "../../components/Header/Header";
import Count from "../../components/Count/Count";
import Quote from "../../components/Quote/Quote";

const Home=()=>{
    return(
        <div>
            <Header />
            <Count />
            <Quote />
        </div>
    )
}
export default Home