import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import DescriptionHeader from './CardDescription/DescriptionHeader';
import DescrptionHero from './CardDescription/DescrptionHero';
import DescriptionAbout from './CardDescription/DescriptionAbout';
import DescriptionTechStack from './CardDescription/DescriptionTechStack';
import DescrptionGallary from './CardDescription/DescrptionGallary';
import Colabrator from './CardDescription/Colabrator';
// import { toggleFavorite } from '../features/CardSlice';

const ShowCardDescription = () => {

    const { state } = useLocation(); // Fast path
    const { id } = useParams(); // Fallback
    const dispatch = useDispatch();
    const navigate = useNavigate();

    // Hybrid: Use state or fallback to Redux by ID
    const fallbackCard = useSelector((store) =>
        store.cards.cardList.find((c) => c.id === parseInt(id))
    );

    const card = state || fallbackCard;


    useEffect(() => {
        if (!card) {
            navigate('/');
        }
    }, [card, navigate]);

    if (!card) {
        return <div>Card not found</div>;
    }


    const details = useSelector((store) => {
        // console.log(store.cards.details)
        return store.cards.details.find((d) => d.id === parseInt(id));
    });

    // console.log(details);
    
    if (!details) {
        return <div>❌ No details found for this project.</div>;
    }


    const about = [details.about, details.fullDescription];
    const techstack = details.TechStack;
    const colabrator = details.Developer;



    return (
        <div>
            <DescriptionHeader cards={card} />
            <DescrptionHero cards={card} detail={details} />
            <DescriptionAbout about={about} />
            <DescriptionTechStack techstack={techstack} />
            <Colabrator colab={colabrator} />
            {/* <Description */}

            {/* <DescrptionGallary /> */}

        </div>
    )
}

export default ShowCardDescription