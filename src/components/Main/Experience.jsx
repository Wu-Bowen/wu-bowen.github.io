import React, { useEffect, useRef, useState } from 'react';
import makeStyles from '@mui/styles/makeStyles';
import jobData from './../data/jobData';
import { KEY_CODES } from './../../utils';
import { useMediaQuery } from '@mui/material/';

import sr from './../../utils/sr';
import configs from './../../config';

const useStyles = makeStyles((theme) => ({
    experienceContainer: {
        margin: '0px auto',
        width: '80vw',
        maxWidth: '700px',
        padding: '100px 0',
        color: theme.palette.secondary.main,
    },
    tabList: {
        position: 'relative',
        zIndex: '3',
        width: 'max-content',
        padding: '0',
        margin: '0',
        listStyle: 'none',
        '@media (max-width:768px)': {
            display: 'flex',
            overflowX: 'auto',
            width: 'calc(100% + 50px)',
            paddingLeft: '50px',
            marginLeft: '-50px',
            marginBottom: '30px',
        },
        '@media (max-width:480px)': {
            width: 'calc(100% + 25px)',
            paddingLeft: '25px',
            marginLeft: '-25px',
        },
    },
    h2: {
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        margin: '10px 0 40px',
        fontSize: 'clamp(26px,5vw,32px)',
        width: '100%',
        whiteSpace: 'nowrap',
        '&::before': {
            position: 'relative',
            top: '4px',
            content: '"01."',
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
    inner: {
        display: 'flex',
        '@media (max-width:768px)': {
            display: 'block',
        },
    },
    tabButton: {
        border: 0,
        background: 'none',
        display: 'flex',
        textDecoration: 'none',
        textDecorationSkipInk: 'auto',
        alignItems: 'center',
        width: '100%',
        height: '50px',
        padding: '0 20px 2px',
        borderLeft: '2px solid rgba(204, 214, 246, .15)',
        transition: 'all 0.25s cubic-bezier(0.645,0.045,0.355,1)',
        fontFamily: theme.fontSecondary,
        fontSize: '13px',
        textAlign: 'left',
        whiteSpace: 'nowrap',
        cursor: 'pointer',
        color: theme.palette.secondary.textColor,
        '&[aria-selected="true"]': {
            color: theme.palette.primary.textColor,
        },
        '@media (max-width:856px)': {
            padding: '0 15px 2px',
        },
        '@media (max-width:768px)': {
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            minWidth: '120px',
            width: '120px',
            padding: '0 15px',
            borderLeft: '0',
            borderBottom: '2px solid rgba(204, 214, 246, .15)',
            textAlign: 'center',
        },
        '&:hover, &:focus-visible': {
            backgroundColor: theme.palette.secondary.mainLowest,
        },
        '&:focus-visible': {
            outline: `2px solid ${theme.palette.primary.textColor}`,
            outlineOffset: '-2px',
        },
    },
    activeTab: {
        position: 'absolute',
        top: '0px',
        left: '0px',
        zIndex: '10',
        width: '2px',
        height: '50px',
        borderRadius: '4px',
        background: theme.palette.primary.textColor,
        transition: 'transform 0.25s cubic-bezier(0.645, 0.045, 0.355, 1)',
        transitionDelay: '0.1s',
        '@media (max-width:768px)': {
            top: 'auto',
            bottom: '0',
            width: '100%',
            maxWidth: '120px',
            height: '2px',
            marginLeft: '50px',
        },
        '@media (max-width:480px)': {
            marginLeft: '25px',
        },
    },
    tabPanels: {
        display: 'block',
        position: 'relative',
        width: '100%',
        marginLeft: '20px',
        '@media (max-width:768px)': {
            marginLeft: '0px',
        },
    },
    tabPanel: {
        width: '100%',
        height: 'auto',
        padding: '10px 5px',
        minHeight: '380px',
        '@media (max-width:768px)': {
            minHeight: 0,
            boxSizing: 'border-box',
        },
    },
    h3: {
        marginBottom: '2px',
        fontSize: '22px',
        fontWeight: '500',
        lineHeight: '1.3',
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
    range: {
        marginBottom: '25px',
        color: theme.palette.secondary.textColor,
        fontFamily: theme.fontSecondary,
        fontSize: '13px',
    },
    descriptionContainer: {
        padding: '0',
        margin: '0',
        listStyle: 'none',
    },
    descriptionContent: {
        paddingLeft: '20px',
        marginBottom: '18px',
        '&::before': {
            content: '"▹"',
            position: 'absolute',
            left: '0px',
            color: theme.palette.primary.textColor,
        },
    },
}));
const Experience = () => {
    const horizontal = useMediaQuery('(max-width:768px)');
    const classes = useStyles();
    const [currentTab, setCurrentTab] = useState(0);
    const tabs = useRef([]);
    const revealContainer = useRef(null);

    const onTabKeyDown = (event, index) => {
        const count = jobData.companies.length;
        const previousKey = horizontal
            ? KEY_CODES.ARROW_LEFT
            : KEY_CODES.ARROW_UP;
        const nextKey = horizontal ? KEY_CODES.ARROW_RIGHT : KEY_CODES.ARROW_DOWN;
        let nextTab;

        switch (event.key) {
            case previousKey:
                nextTab = (index - 1 + count) % count;
                break;
            case nextKey:
                nextTab = (index + 1) % count;
                break;
            case 'Home':
                nextTab = 0;
                break;
            case 'End':
                nextTab = count - 1;
                break;
            default:
                return;
        }

        event.preventDefault();
        setCurrentTab(nextTab);
        tabs.current[nextTab]?.focus();
    };

    useEffect(() => {
        sr.reveal(revealContainer.current, configs.srConfig());
    }, []);

    return (
        <div
            className={classes.experienceContainer}
            id="experience"
            ref={revealContainer}
        >
            <h2 className={classes.h2}>Where I've Worked</h2>
            <div className={classes.inner}>
                <div
                    className={classes.tabList}
                    role="tablist"
                    aria-label="Job tabs"
                    aria-orientation={horizontal ? 'horizontal' : 'vertical'}
                >
                    {jobData?.companies &&
                        jobData.companies.map((company, i) => {
                            return (
                                <button
                                    key={i}
                                    className={classes.tabButton}
                                    type="button"
                                    onClick={() => {
                                        setCurrentTab(i);
                                    }}
                                    onKeyDown={(event) => onTabKeyDown(event, i)}
                                    ref={(el) => (tabs.current[i] = el)}
                                    id={`tab-${i}`}
                                    role="tab"
                                    tabIndex={currentTab === i ? 0 : -1}
                                    aria-selected={currentTab === i}
                                    aria-controls={`panel-${i}`}
                                >
                                    <span> {company.companyName} </span>
                                </button>
                            );
                        })}
                    <div
                        className={classes.activeTab}
                        style={
                            horizontal
                                ? {
                                      transform: `translateX(${
                                          currentTab * 120
                                      }px)`,
                                  }
                                : {
                                      transform: `translateY(${
                                          currentTab * 50
                                      }px)`,
                                  }
                        }
                    />
                </div>

                <div className={classes.tabPanels}>
                    {jobData?.companies &&
                        jobData.companies.map((company, i) => {
                            return (
                                <div
                                    key={i}
                                    className={classes.tabPanel}
                                    id={`panel-${i}`}
                                    role="tabpanel"
                                    tabIndex={currentTab === i ? 0 : -1}
                                    aria-labelledby={`tab-${i}`}
                                    aria-hidden={currentTab !== i}
                                    hidden={currentTab !== i}
                                >
                                    <h3 className={classes.h3}>
                                        <span> {company.title} </span>
                                        <span className="company">
                                            {' @ '}
                                            <a
                                                href={company.url}
                                                className={classes.anchor}
                                                rel="noopener noreferrer"
                                                target="_blank"
                                            >
                                                {company.companyName}
                                            </a>
                                        </span>
                                    </h3>
                                    <p className="range">
                                        <span className={classes.range}>
                                            {company.range}
                                        </span>
                                    </p>
                                    <ul
                                        className={classes.descriptionContainer}
                                    >
                                        {company.roleDescription.map(
                                            (description, j) => {
                                                return (
                                                    <li
                                                        key={j}
                                                        className={
                                                            classes.descriptionContent
                                                        }
                                                    >
                                                        {description}
                                                    </li>
                                                );
                                            }
                                        )}
                                    </ul>
                                </div>
                            );
                        })}
                </div>
            </div>
        </div>
    );
};

export default Experience;
