import React, { useEffect, useRef } from 'react';
import makeStyles from '@mui/styles/makeStyles';

import sr from './../../utils/sr';
import configs from './../../config';

const useStyles = makeStyles((theme) => ({
    aboutContainer: {
        margin: '0px auto',
        width: '80vw',
        maxWidth: '1000px',
        padding: '100px 0',
    },

    h2: {
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        margin: '10px 0 40px',
        fontSize: 'clamp(26px,5vw,32px)',
        width: '100%',
        whiteSpace: 'nowrap',
        color: theme.palette.secondary.main,
        '&::before': {
            position: 'relative',
            top: '4px',
            content: '"02."',
            marginRight: '10px',
            color: theme.palette.primary.textColor,
            fontFamily: theme.fontSecondary,
            fontSize: 'clamp(16px,3vw,20px)',
            fontWeight: '400',
        },
        '&::after': {
            content: '""',
            display: 'block',
            position: 'relative',
            top: '4px',
            width: '300px',
            height: '1px',
            marginLeft: '25px',
            backgroundColor: theme.palette.secondary.mainLowest,
        },
    },
    h3: {
        marginTop: '10px',
        fontSize: '60px',
        color: theme.palette.secondary.textColor,
    },
    p: {
        margin: '0 0 15px',
        marginBlockStart: '1em',
        marginBlockEnd: '1em',
        marginInlineStart: '0px',
        marginInlineEnd: '0px',
        color: theme.palette.secondary.textColor,
    },
    list: {
        display: 'grid',
        gridTemplateColumns: 'repeat(2, minmax(140px, 200px))',
        padding: 0,
        margin: '20px 0 0 0',
        overflow: 'hidden',
        listStyle: 'none',
    },
    listElement: {
        position: 'relative',
        margingBottom: '10px',
        paddingLeft: '20px',
        fontFamily: theme.fontSecondary,
        color: theme.palette.secondary.textColor,
        fontSize: '13px',
        '&::before': {
            content: '"▹"',
            position: 'absolute',
            left: '0',
            color: theme.palette.primary.textColor,
            fontSize: '14px',
            lineHeight: '17px',
        },
    },
    inner: {
        display: 'grid',
        gridTemplateColumns: '3fr 2fr',
        gap: '50px',
        '@media (max-width:768px)': {
            display: 'block',
        },
    },
    imageWrapper: {
        display: 'flex',
        position: 'relative',
        maxWidth: '300px',
        height: 'fit-content',
        boxShadow: '0 10px 30px -15px #37474f',
        width: '100%',
        minWidth: '200px',
        borderRadius: '4px',
        backgroundColor: '#4e8871',
        '&:hover, &:focus': {
            background: 'transparent',
            outline: '0',
            '&:after': {
                top: '15px',
                left: '15px',
            },
            '& img': {
                filter: 'none',
                mixBlendMode: 'normal',
            },
        },
        '&:before, &:after': {
            content: '""',
            display: 'block',
            position: 'absolute',
            width: '100%',
            height: '100%',
            borderRadius: '4px',
            transition: 'all 0.25s cubic-bezier(0.645,0.045,0.355,1)',
        },
        '&::before': {
            top: 0,
            left: 0,
        },
        '&::after': {
            border: '2px solid #4e8871',
            top: '20px',
            left: '20px',
            zIndex: '0',
        },
    },
    image: {
        position: 'relative',
        height: '100%',
        borderRadius: '4px',
        mixBlendMode: 'multiply',
        filter: 'grayscale(100%) contrast(1)',
        transition: 'all 0.25s cubic-bezier(0.645,0.045,0.355,1)',
        zIndex: '1',
    },
    innerText: {
        '@media (max-width:768px)': {
            paddingBottom: '60px',
        },
    },
}));
const About = () => {
    const classes = useStyles();
    const revealContainer = useRef(null);

    useEffect(() => {
        sr.reveal(revealContainer.current, configs.srConfig());
    }, []);

    const skills = ['TypeScript', 'React', 'Node.js', 'Python', 'SQL'];

    return (
        <div>
            <div
                className={classes.aboutContainer}
                id="about"
                ref={revealContainer}
            >
                <h2 className={classes.h2}>About Me</h2>

                <div className={classes.inner}>
                    <div className={classes.innerText}>
                        <div>
                            <p className={classes.p}>
                                I got into computer science at NYU because I
                                liked turning a few lines of code into something
                                people could interact with. That took me from
                                building web apps to working on the cloud
                                infrastructure behind them.
                            </p>

                            <p className={classes.p}>
                                Outside of work, I like building games and
                                experimenting with tools for learning and
                                collaboration.
                            </p>

                            <p className={classes.p}>
                                A few technologies I've built with:
                            </p>
                        </div>

                        <ul className={classes.list}>
                            {skills &&
                                skills.map((skill, i) => (
                                    <li className={classes.listElement} key={i}>
                                        {skill}
                                    </li>
                                ))}
                        </ul>
                    </div>

                    <div className={classes.imageWrapper}>
                        <img
                            className={classes.image}
                            src="/profileImage.jpg"
                            width={'100%'}
                            alt="Portrait of Eric Wu"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
