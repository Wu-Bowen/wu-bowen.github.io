import React from 'react';
import makeStyles from '@mui/styles/makeStyles';
import Pdf from '../../files/resume.pdf';
import configs from '../../config';

const useStyles = makeStyles((theme) => ({
    introContainer: {
        display: 'flex',
        justifyContent: 'center',
        flexDirection: 'column',
        alignItems: 'flex-start',
        minHeight: '100svh',
        boxSizing: 'border-box',
        padding: '100px 0 56px',
        margin: '0 auto',
        width: '80vw',
        maxWidth: '1000px',
        '@media (prefers-reduced-motion: no-preference)': {
            animation: '$reveal 280ms ease-out both',
        },
    },
    '@keyframes reveal': {
        from: { opacity: 0, transform: 'translateY(12px)' },
        to: { opacity: 1, transform: 'translateY(0)' },
    },
    eyebrow: {
        margin: '0 0 16px',
        color: theme.palette.primary.textColor,
        fontFamily: theme.fontSecondary,
        fontSize: '20px',
        fontWeight: '400',
    },
    name: {
        margin: '0',
        fontSize: '60px',
        color: theme.palette.secondary.main,
        '@media (max-width:768px)': {
            fontSize: '50px',
        },
    },
    headline: {
        margin: '10px 0 0',
        fontSize: '60px',
        color: theme.palette.secondary.textColor,
        '@media (max-width:768px)': {
            fontSize: 'clamp(32px, 7vw, 50px)',
        },
    },
    p: {
        margin: '20px 0 0',
        maxWidth: '500px',
        color: theme.palette.secondary.textColor,
    },
    anchor: {
        display: 'inline-block',
        textDecoration: 'none',
        textDecorationColor: 'transparent',
        color: theme.palette.primary.textColor,
        '&::after': {
            content: '""',
            width: '0px',
            height: '2px',
            display: 'block',
            background: theme.palette.primary.textColorLower,
            transition: '300ms',
        },
        '&:hover::after': {
            width: '100%',
        },
    },
    actions: {
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: '12px 20px',
        marginTop: '32px',
    },
    action: {
        display: 'inline-block',
        color: theme.palette.primary.textColor,
        backgroundColor: 'transparent',
        border: '1px solid',
        borderRadius: '4px',
        padding: '0.95rem 1.15rem',
        fontSize: '14px',
        fontFamily: theme.fontSecondary,
        lineHeight: 1,
        textDecoration: 'none',
        cursor: 'pointer',
        transition: 'all 0.25s cubic-bezier(0.645,0.045,0.355,1)',
        '&:hover, &:focus-visible': {
            backgroundColor: theme.palette.primary.textColorLowest,
        },
    },
    primaryAction: {
        color: theme.palette.background,
        backgroundColor: theme.palette.primary.textColor,
        borderColor: theme.palette.primary.textColor,
        '&:hover, &:focus-visible': {
            color: theme.palette.primary.textColor,
        },
    },
}));

const Intro = () => {
    const classes = useStyles();

    return (
        <div className={classes.introContainer}>
            <p className={classes.eyebrow}>Software engineer at GitHub</p>
            <h1 className={classes.name}>Eric Wu.</h1>
            <h2 className={classes.headline}>
                I build cloud infrastructure and developer tools.
            </h2>
            <p className={classes.p}>
                At GitHub, I work on regional provisioning and capacity testing
                for GitHub Enterprise Cloud. Before that, I helped build
                a workflow assistant and the workflow designer for Azure Logic
                Apps at Microsoft.
            </p>
            <div className={classes.actions}>
                <a
                    href="#projects"
                    className={`${classes.action} ${classes.primaryAction}`}
                >
                    Explore my work
                </a>
                <a
                    href={Pdf}
                    className={classes.action}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Résumé
                </a>
                <a href={`mailto:${configs.email}`} className={classes.anchor}>
                    Get in touch
                </a>
            </div>
        </div>
    );
};

export default Intro;
