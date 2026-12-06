// @ts-check

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.

 @type {import('@docusaurus/plugin-content-docs').SidebarsConfig}
 */
export default {
  appuntiSidebar: [
    {
      type: 'category',
      label: '3CS',
      items: [
        {
              type: 'doc',
              id: '3cs/3cs',
            },
            {
              type: 'category',
              label: "Italiano",
              items: [
                {
                  type: 'doc',
                  id: '3cs/italiano/tema',
                },
                {
                  type: 'doc',
                  id: '3cs/italiano/nascita-lingua-italiana',
                },
                {
                  type: 'doc',
                  id: '3cs/italiano/dante',
                },
                {
                  type: 'doc',
                  id: '3cs/italiano/dante-influenze',
                },
                {
                  type: 'doc',
                  id: '3cs/italiano/divina-commedia',
                },
                {
                  type: 'doc',
                  id: '3cs/italiano/inferno-canto-5',
                },
              ]
            },
        {
          type: 'category',
          label: "Storia",
          items: [
            {
              type: 'doc',
              id: '3cs/storia/medioevo-intro',
            },
            {
              type: 'doc',
              id: '3cs/storia/regni-romano-barbarici',
            },
            {
              type: 'doc',
              id: '3cs/storia/longobardi',
            },
            {
              type: 'doc',
              id: '3cs/storia/impero-romano-oriente',
            },
            {
              type: 'doc',
              id: '3cs/storia/carlo-magno-e-la-chiesa',
            },
          ]
        },


        {
          type: 'category',
          label: "Geopedologia ed Estimo",
          items: [
            {
              type: 'doc',
              id: '3cs/geopedologia-estimo/tettonica-placche',
            },
            {
              type: 'doc',
              id: '3cs/geopedologia-estimo/rocce',
            },
            {
              type: 'doc',
              id: '3cs/geopedologia-estimo/minerali',
            },
            {
              type: 'doc',
              id: '3cs/geopedologia-estimo/suolo',
            },
            {
              type: 'doc',
              id: '3cs/geopedologia-estimo/suolo-acqua',
            },
            {
              type: 'doc',
              id: '3cs/geopedologia-estimo/biosfera',
            },
            {
              type: 'doc',
              id: '3cs/geopedologia-estimo/cicli-geochimici',
            },
            {
              type: 'doc',
              id: '3cs/geopedologia-estimo/inquinamento-ambientale',
            },
          ]
        },

        {
          type: 'category',
          label: "Topografia",
          items: [
            {
              type: 'doc',
              id: '3cs/topografia/formule-risoluzione-triangoli-spiegazione',
            },


          ]
        },
      ],
    },

  ],
};
