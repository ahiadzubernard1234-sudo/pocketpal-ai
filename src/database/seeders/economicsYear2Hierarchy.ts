/**
 * SHS Economics Year 2 – Curriculum Hierarchy
 * Source structure derived from the official Ghana Ministry of Education
 * Year 2 Economics Learner Material (2025) table of contents.
 *
 * IMPORTANT: This file contains only titles and structure.
 * No copyrighted textbook text is included.
 * Content summaries and questions must be original.
 */

export interface HierarchyTopic {
  name: string;
  description?: string;
  sortOrder: number;
}

export interface HierarchySubStrand {
  name: string;
  description?: string;
  sortOrder: number;
  topics: HierarchyTopic[];
}

export interface HierarchyStrand {
  name: string;
  yearGroup: number; // 2 = SHS Year 2
  description?: string;
  sortOrder: number;
  subStrands: HierarchySubStrand[];
}

export interface HierarchySubject {
  name: string;
  code: string;
  description: string;
  icon?: string;
  sortOrder: number;
  strands: HierarchyStrand[];
}

export const ECONOMICS_YEAR_2: HierarchySubject = {
  name: 'Economics',
  code: 'ECON',
  description:
    'Senior High School Economics – Year 2. Covers tools of economic analysis, demand, utility, production, supply, market structures, equilibrium, macroeconomic variables, money & public finance, and agriculture/industry/trade.',
  icon: 'chart-line',
  sortOrder: 1,
  strands: [
    {
      name: 'Tools in Economic Analysis',
      yearGroup: 2,
      description: 'Introduction to the language, tools and methods used in economic analysis.',
      sortOrder: 1,
      subStrands: [
        {
          name: 'Introduction to the Subject of Economics',
          sortOrder: 1,
          topics: [
            {
              name: 'Economese – The Language of Economics',
              description: 'Specialised terms used by economists (GDP, inflation, opportunity cost, etc.).',
              sortOrder: 1,
            },
            {
              name: 'Infographics in Economics',
              description: 'Using visual representations to present economic data clearly.',
              sortOrder: 2,
            },
            {
              name: 'Algebra as a Tool in Economic Analysis',
              description: 'Using equations and variables to calculate utility, revenue, cost and other economic quantities.',
              sortOrder: 3,
            },
          ],
        },
      ],
    },
    {
      name: 'Demand',
      yearGroup: 2,
      description: 'Understanding demand for goods and services and the factors that influence it.',
      sortOrder: 2,
      subStrands: [
        {
          name: 'Demand for Goods and Services',
          sortOrder: 1,
          topics: [
            {
              name: 'Meaning and Law of Demand',
              description: 'Definition of demand and the inverse relationship between price and quantity demanded.',
              sortOrder: 1,
            },
            {
              name: 'Demand Schedule and Demand Curve',
              description: 'Tabular and graphical representation of demand.',
              sortOrder: 2,
            },
            {
              name: 'Change in Quantity Demanded vs Change in Demand',
              description: 'Movement along the curve versus shift of the entire demand curve.',
              sortOrder: 3,
            },
            {
              name: 'Factors Affecting Demand',
              description: 'Income, tastes, prices of related goods, expectations, population, etc.',
              sortOrder: 4,
            },
          ],
        },
      ],
    },
    {
      name: 'Utility / Consumer Behaviour',
      yearGroup: 2,
      description: 'How consumers make rational decisions based on utility and satisfaction.',
      sortOrder: 3,
      subStrands: [
        {
          name: 'Consumer Behaviour',
          sortOrder: 1,
          topics: [
            {
              name: 'Concept of Utility',
              description: 'Total utility, marginal utility and average utility.',
              sortOrder: 1,
            },
            {
              name: 'Law of Diminishing Marginal Utility',
              description: 'Why additional units of a good eventually give less extra satisfaction.',
              sortOrder: 2,
            },
            {
              name: 'Utility Curves (TU, MU, AU)',
              description: 'Graphical representation and relationships between the three utility concepts.',
              sortOrder: 3,
            },
            {
              name: 'Consumer Equilibrium',
              description: 'How a consumer maximises satisfaction given prices and income.',
              sortOrder: 4,
            },
          ],
        },
      ],
    },
    {
      name: 'Production, Cost & Revenue',
      yearGroup: 2,
      description: 'How firms produce goods and services and the costs and revenues involved.',
      sortOrder: 4,
      subStrands: [
        {
          name: 'Production of Goods and Services',
          sortOrder: 1,
          topics: [
            {
              name: 'Meaning and Types of Production',
              description: 'Primary, secondary and tertiary production; labour-intensive vs capital-intensive methods.',
              sortOrder: 1,
            },
            {
              name: 'Factors of Production',
              description: 'Land, labour, capital and entrepreneurship.',
              sortOrder: 2,
            },
            {
              name: 'Costs of Production',
              description: 'Fixed cost, variable cost, total cost, average costs and marginal cost.',
              sortOrder: 3,
            },
            {
              name: 'Revenue Concepts',
              description: 'Total revenue, average revenue, marginal revenue and the relationship to profit.',
              sortOrder: 4,
            },
          ],
        },
      ],
    },
    {
      name: 'Supply',
      yearGroup: 2,
      description: 'Understanding supply of goods and services and the factors that influence it.',
      sortOrder: 5,
      subStrands: [
        {
          name: 'Supply of Goods and Services',
          sortOrder: 1,
          topics: [
            {
              name: 'Meaning and Law of Supply',
              description: 'Direct relationship between price and quantity supplied.',
              sortOrder: 1,
            },
            {
              name: 'Supply Schedule and Supply Curve',
              description: 'Tabular and graphical representation of supply.',
              sortOrder: 2,
            },
            {
              name: 'Change in Quantity Supplied vs Change in Supply',
              description: 'Movement along the curve versus shift of the entire supply curve.',
              sortOrder: 3,
            },
            {
              name: 'Factors Affecting Supply',
              description: 'Cost of production, technology, taxes, subsidies, weather, number of sellers, etc.',
              sortOrder: 4,
            },
          ],
        },
      ],
    },
    {
      name: 'Market Structure',
      yearGroup: 2,
      description: 'Different types of market structures and how firms behave in each.',
      sortOrder: 6,
      subStrands: [
        {
          name: 'Market Analysis',
          sortOrder: 1,
          topics: [
            {
              name: 'Perfect Competition',
              description: 'Features, price and output determination, short-run and long-run profits.',
              sortOrder: 1,
            },
            {
              name: 'Monopoly',
              description: 'Features, sources of monopoly power, price and output, profits.',
              sortOrder: 2,
            },
            {
              name: 'Monopolistic Competition',
              description: 'Features, product differentiation, short-run and long-run profits.',
              sortOrder: 3,
            },
            {
              name: 'Types of Profit',
              description: 'Normal profit, super-normal profit and sub-normal profit (losses) in different market structures.',
              sortOrder: 4,
            },
          ],
        },
      ],
    },
    {
      name: 'Market Equilibrium',
      yearGroup: 2,
      description: 'How prices are determined by the interaction of demand and supply.',
      sortOrder: 7,
      subStrands: [
        {
          name: 'Price and Equilibrium Analysis',
          sortOrder: 1,
          topics: [
            {
              name: 'Meaning of Market Equilibrium',
              description: 'The price and quantity at which quantity demanded equals quantity supplied.',
              sortOrder: 1,
            },
            {
              name: 'Equilibrium using Demand and Supply Curves',
              description: 'Graphical determination of equilibrium price and quantity.',
              sortOrder: 2,
            },
            {
              name: 'Equilibrium using Algebra',
              description: 'Solving simultaneous demand and supply equations to find equilibrium.',
              sortOrder: 3,
            },
            {
              name: 'Effects of Changes in Demand or Supply on Equilibrium',
              description: 'How shifts in demand or supply change the equilibrium price and quantity.',
              sortOrder: 4,
            },
          ],
        },
      ],
    },
    {
      name: 'Macroeconomic Variables',
      yearGroup: 2,
      description: 'Key indicators used to measure the performance of the whole economy.',
      sortOrder: 8,
      subStrands: [
        {
          name: 'Macroeconomic Variables (GDP, Inflation, Unemployment, Exchange Rate)',
          sortOrder: 1,
          topics: [
            {
              name: 'Gross Domestic Product (GDP) and National Income',
              description: 'Meaning, approaches to measurement (product, income, expenditure) and related concepts.',
              sortOrder: 1,
            },
            {
              name: 'Inflation',
              description: 'Meaning, types, causes, effects and measurement of inflation.',
              sortOrder: 2,
            },
            {
              name: 'Unemployment',
              description: 'Meaning, types, causes and effects of unemployment.',
              sortOrder: 3,
            },
            {
              name: 'Exchange Rate',
              description: 'Meaning of exchange rate, determination and effects of changes in the value of the cedi.',
              sortOrder: 4,
            },
          ],
        },
      ],
    },
    {
      name: 'Money, Financial Institutions and Public Finance',
      yearGroup: 2,
      description: 'The role of money, banks and government finance in the economy.',
      sortOrder: 9,
      subStrands: [
        {
          name: 'Concept of Money, Financial Institutions and Public Finance',
          sortOrder: 1,
          topics: [
            {
              name: 'Nature and Functions of Money',
              description: 'Definition, characteristics and functions of money.',
              sortOrder: 1,
            },
            {
              name: 'Financial Institutions',
              description: 'Central bank, commercial banks and other financial institutions in Ghana.',
              sortOrder: 2,
            },
            {
              name: 'Public Finance and Taxation',
              description: 'Government revenue and expenditure, types and principles of taxation.',
              sortOrder: 3,
            },
            {
              name: 'Effects and Classification of Taxes',
              description: 'Direct vs indirect taxes; progressive, proportional and regressive taxes.',
              sortOrder: 4,
            },
          ],
        },
      ],
    },
    {
      name: 'Agriculture, Industries and Trade',
      yearGroup: 2,
      description: 'The structure and importance of the real sectors of the Ghanaian economy.',
      sortOrder: 10,
      subStrands: [
        {
          name: 'Agriculture, Industrialisation and Trade',
          sortOrder: 1,
          topics: [
            {
              name: 'Agriculture in Ghana',
              description: 'Importance, challenges and policies related to the agricultural sector.',
              sortOrder: 1,
            },
            {
              name: 'Industrialisation',
              description: 'Meaning, types, importance and challenges of industrial development in Ghana.',
              sortOrder: 2,
            },
            {
              name: 'International Trade',
              description: 'Exports, imports, balance of trade and balance of payments.',
              sortOrder: 3,
            },
            {
              name: 'Trade Policy and Economic Development',
              description: 'How trade and industrial policies contribute to national development.',
              sortOrder: 4,
            },
          ],
        },
      ],
    },
  ],
};
