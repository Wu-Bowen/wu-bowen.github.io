const featuredData = {
    projects: [
        {
            name: 'Copilot for Azure Logic Apps',
            category: 'Microsoft / Developer tools',
            description:
                'A natural-language assistant for building and understanding Azure Logic Apps workflows.',
            detailLabel: 'How we built the workflow assistant',
            details:
                'I led full-stack development across the workflow designer UI and retrieval systems. The assistant gives users a way to ask questions about a workflow and get help creating or editing it without leaving the designer.',
            external:
                'https://learn.microsoft.com/en-us/azure/logic-apps/workflow-assistant-standard',
            linkLabel: 'Read the Workflow Assistant docs',
        },
        {
            name: 'Gemini Groove',
            category: 'Personal project / Web audio',
            description:
                'A music player with a live demo, built to be embedded in other React apps.',
            detailLabel: 'How I made the player reusable',
            details:
                'I built the player as a standalone React component so the same interface could be used in more than one app. The demo shows what that player looks like on its own.',
            external: 'https://geminigroove.netlify.app/',
            linkLabel: 'Try the music player',
        },
    ],
};

export default featuredData;
