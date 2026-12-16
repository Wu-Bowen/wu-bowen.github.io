import React, { useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import anime from 'animejs';
import styled from 'styled-components';
import IconLoader from './Icons/IconLoader';
import { blueGrey } from '@mui/material/colors';

const StyledLoader = styled.div`
    ${({ theme }) => theme};
    position: fixed;
    top: 0;
    bottom: 0;
    left: 0;
    right: 0;
    width: 100%;
    height: 100%;
    display: grid;
    place-items: center;
    background-color: ${blueGrey[900]};
    .logo-wrapper {
        width: clamp(100px, 16vw, 180px);
        svg {
            display: block;
            width: 100%;
            fill: none;
            user-select: none;
            #E {
                opacity: 0;
            }
        }
    }
`;

const Loader = ({ finishLoading }) => {
    const logoRef = useRef(null);

    useEffect(() => {
        const logo = logoRef.current;
        // Bound the wait if the animation frame loop is interrupted.
        const fallback = setTimeout(finishLoading, 1400);
        const loader = anime.timeline({
            complete: finishLoading,
        });

        loader
            .add({
                targets: logo.querySelector('path'),
                duration: 550,
                easing: 'easeInOutQuart',
                strokeDashoffset: [anime.setDashoffset, 0],
            })
            .add(
                {
                    targets: logo.querySelector('#E'),
                    duration: 320,
                    easing: 'easeOutCubic',
                    opacity: [0, 1],
                },
                '-=120'
            )
            .add({
                targets: logo,
                duration: 230,
                easing: 'easeInCubic',
                opacity: [1, 0],
                scale: [1, 0.92],
            });
        return () => {
            clearTimeout(fallback);
            loader.pause();
        };
    }, [finishLoading]);

    return (
        <StyledLoader aria-hidden="true">
            <div className="logo-wrapper" ref={logoRef}>
                <IconLoader />
            </div>
        </StyledLoader>
    );
};

Loader.propTypes = {
    finishLoading: PropTypes.func.isRequired,
};

export default Loader;
