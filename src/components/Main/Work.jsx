import React from 'react';
import makeStyles from '@mui/styles/makeStyles';
import featuredData from '../data/featuredData';

const useStyles = makeStyles((theme) => ({
    section: {
        margin: '0 auto',
        width: '80vw',
        maxWidth: '1000px',
        padding: '100px 0 0',
        color: theme.palette.secondary.main,
    },
    heading: {
        fontSize: 'clamp(26px, 5vw, 36px)',
        margin: '0 0 24px',
        '&::before': {
            content: '"03."',
            marginRight: '10px',
            color: theme.palette.primary.textColor,
            fontFamily: theme.fontSecondary,
            fontSize: 'clamp(16px, 3vw, 20px)',
            fontWeight: '400',
        },
    },
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
        alignItems: 'start',
        gap: '16px',
        listStyle: 'none',
        margin: '0',
        padding: '0',
        '@media (max-width:768px)': {
            gridTemplateColumns: 'minmax(0, 1fr)',
        },
    },
    card: {
        padding: 'clamp(20px, 4vw, 36px)',
        border: `1px solid ${theme.palette.secondary.mainLowest}`,
        borderTopColor: theme.palette.primary.textColorLower,
        borderRadius: '12px',
        background: `linear-gradient(155deg, ${theme.palette.primary.textColorLowest}, transparent 65%), ${theme.palette.primary.main}`,
        overflowWrap: 'anywhere',
    },
    category: {
        margin: '0 0 12px',
        fontFamily: theme.fontSecondary,
        fontSize: '13px',
        color: theme.palette.primary.textColor,
    },
    title: {
        margin: '0',
        fontSize: 'clamp(22px, 4vw, 30px)',
        lineHeight: 1.15,
    },
    description: {
        color: theme.palette.secondary.mainTint,
        lineHeight: 1.6,
        margin: '12px 0 18px',
    },
    details: {
        borderTop: `1px solid ${theme.palette.secondary.mainLowest}`,
        paddingTop: '14px',
        '& summary': {
            width: 'fit-content',
            cursor: 'pointer',
            fontWeight: '600',
        },
        '& p': {
            color: theme.palette.secondary.mainTint,
            lineHeight: 1.6,
        },
    },
    link: {
        display: 'inline-block',
        marginTop: '18px',
        color: theme.palette.primary.textColor,
        textUnderlineOffset: '4px',
    },
}));

const Work = () => {
    const classes = useStyles();

    return (
        <section id="projects" className={classes.section}>
            <h2 className={classes.heading}>Selected Work</h2>
            <ul className={classes.grid}>
                {featuredData.projects.map((project) => (
                    <li key={project.name} className={classes.card}>
                        <article>
                            <p className={classes.category}>
                                {project.category}
                            </p>
                            <h3 className={classes.title}>{project.name}</h3>
                            <p className={classes.description}>
                                {project.description}
                            </p>
                            <details className={classes.details}>
                                <summary>{project.detailLabel}</summary>
                                <p>{project.details}</p>
                            </details>
                            <a
                                className={classes.link}
                                href={project.external}
                                rel="noopener noreferrer"
                                target="_blank"
                            >
                                {project.linkLabel}
                            </a>
                        </article>
                    </li>
                ))}
            </ul>
        </section>
    );
};

export default Work;
