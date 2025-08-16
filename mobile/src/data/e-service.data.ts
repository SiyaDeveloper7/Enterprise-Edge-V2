import { EServiceModel } from '../models/e-service.model';

export const EServiceData: EServiceModel[] = [
    {
        icon: 'account-child',
        title: 'Birth & Parenting',
        subCategories: [
            {
                name: 'Birth And Pregnancy',
                subs: [
                    {
                        name: 'Prenatal care',
                        url: 'https://www.gov.za/services/services-residents/birth/prenatal-care',
                    },
                    {
                        name: 'About doing a pregnancy test',
                        url: 'https://www.gov.za/services/birth/pregnancy-test',
                    },
                    {
                        name: 'Paternity test',
                        url: 'https://www.gov.za/services/services-residents/birth/paternity-test',
                    },
                    {
                        name: 'Register birth',
                        url: 'https://www.gov.za/services/services-residents/birth/register-birth',
                    },
                    {
                        name: 'Postnatal care',
                        url: 'https://www.gov.za/services/services-residents/birth/postnatal-care-after-birth',
                    },
                    {
                        name: 'Terminate pregnancy',
                        url: 'https://www.gov.za/services/services-residents/birth/terminate-pregnancy',
                    },
                    {
                        name: 'Child immunisation',
                        url: 'https://www.gov.za/services/services-residents/parenting/child-care/child-immunisation',
                    },
                ]
            },
            {
                name: 'Relationships',
                subs: [
                    {
                        name: 'Marriage',
                        url: 'https://www.gov.za/services/services-residents/relationships/marriage',
                    },
                    {
                        name: 'Domestic violence',
                        url: 'https://www.gov.za/services/services-residents/relationships/domesticviolence',
                    },
                ]
            },
        ]
    },
    {
        icon: 'tractor',
        title: 'Agriculture & Land',
        subCategories: [
            {
                name: 'Land Services',
                subs: [
                    {
                        name: 'PGLUM',
                        url: 'https://www.eservices.gov.za/tonkana/category/agricltureLand.xhtml',
                    },
                ]
            },
            {
                name: 'Agro Processing',
                subs: [
                    {
                        name: 'Agro Industry',
                        url: 'https://www.eservices.gov.za/tonkana/category/agricltureLand.xhtml',
                    },
                ]
            },
        ]
    },
    {
        icon: 'nature-people',
        title: 'Employment & Labour',
        subCategories: [
            {
                name: 'World of work',
                subs: [
                    {
                        name: 'Professional registration',
                        url: 'https://www.gov.za/services/professional-registration',
                    },
                    {
                        name: 'Tax',
                        url: 'https://www.gov.za/services/tax',
                    },
                    {
                        name: 'Employee rights',
                        url: 'https://www.gov.za/services/employee-rights',
                    },
                    {
                        name: 'Compensation Fund',
                        url: 'https://www.gov.za/services/compensation-fund',
                    },
                    {
                        name: 'UIF',
                        url: 'https://www.gov.za/services/uif',
                    },
                ]
            },
            {
                name: 'Labour',
                subs: [
                    {
                        name: 'Labour Relations',
                        url: 'https://www.gov.za/services/labour-relations',
                    },
                    {
                        name: 'Trade unions',
                        url: 'https://www.gov.za/services/trade-unions',
                    },
                    {
                        name: 'Compensation fund',
                        url: 'https://www.gov.za/services/employee-rights',
                    },
                    {
                        name: 'Compensation Fund',
                        url: 'https://www.gov.za/services/compensation-fund',
                    },
                    {
                        name: 'UIF',
                        url: 'https://www.gov.za/services/uif',
                    },
                ]
            },
        ]
    },
    {
        icon: 'scale-balance',
        title: 'Legal and Defence',
        subCategories: [
            {
                name: 'Dealing with the law',
                subs: [
                    {
                        name: 'Report crime',
                        url: 'https://www.gov.za/services/services-residents/dealing-law/report-crime',
                    },
                    {
                        name: 'Legal matters',
                        url: 'https://www.gov.za/services/services-residents/dealing-law/legal-matters',
                    },
                    {
                        name: 'Firearms',
                        url: 'https://www.gov.za/services/services-residents/dealing-law/firearms',
                    },
                    {
                        name: 'Victim empowerment',
                        url: 'https://www.gov.za/services/services-residents/dealing-law/victim-empowerment',
                    },
                ]
            },
            {
                name: 'The Master of High Court',
                subs: [
                    {
                        name: 'The Guardian’s Fund',
                        url: 'https://www.justice.gov.za/master/guardian.html',
                    },
                    {
                        name: 'Administration of Trusts',
                        url: 'https://www.justice.gov.za/master/trust.html',
                    },
                    {
                        name: 'Deceased Estates',
                        url: 'https://www.justice.gov.za/master/deceased.html',
                    },
                    {
                        name: 'Insolvency Matters',
                        url: 'https://www.justice.gov.za/master/insolvency.html',
                    },
                    {
                        name: 'Wills and Intestate Succession',
                        url: 'https://www.justice.gov.za/master/index.html',
                    },
                ]
            },
            {
                name: 'Justice',
                subs: [
                    {
                        name: 'The South African Judiciary',
                        url: 'https://www.judiciary.org.za/',
                    },
                    {
                        name: 'National Director of Public Prosecution',
                        url: 'https://www.npa.gov.za/',
                    },
                    {
                        name: 'Law Society of South Africa',
                        url: 'https://www.lssa.org.za/',
                    },
                    {
                        name: 'South African Board for Sheriffs',
                        url: 'https://www.sheriffs.org.za/',
                    },
                ]
            },
            {
                name: 'Chapter 9 Institutions',
                subs: [
                    {
                        name: 'SA Human Rights Commission',
                        url: 'https://www.sahrc.org.za/',
                    },
                    {
                        name: 'Public Protector South Africa',
                        url: 'http://www.pprotect.org/',
                    },
                    {
                        name: 'Commission on Gender Equality',
                        url: 'https://cge.org.za/',
                    },
                    {
                        name: 'Special Investigating Unit',
                        url: 'https://www.siu.org.za/',
                    },
                ]
            },
            {
                name: 'Stay safe',
                subs: [
                    {
                        name: 'Police',
                        url: 'https://www.saps.gov.za/about/about.php',
                    },
                    {
                        name: 'Defence Force',
                        url: 'http://www.dod.mil.za/about',
                    },
                    {
                        name: 'Private security companies',
                        url: 'https://www.psira.co.za/search-joomla/organizational-overview.html',
                    },
                ]
            },
        ]
    },
    {
        icon: 'compass-rose',
        title: 'Retirement & Death',
        subCategories: [
            {
                name: 'Retirement and old age',
                subs: [
                    {
                        name: 'Apply for admission to older persons residential facilities',
                        url: 'https://www.gov.za/services/retirement-and-old-age/admission-older-persons-residential-facilities',
                    },
                ]
            },
            {
                name: 'Certification',
                subs: [
                    {
                        name: 'Register as a community based caregiver for older persons',
                        url: 'https://www.gov.za/services/retirement-and-old-age-register-business-or-organisation/register-community-based-care',
                    },
                    {
                        name: 'Register as caregiver for older persons',
                        url: 'https://www.gov.za/services/retirement-and-old-age/register-caregiver-older-persons',
                    },
                    {
                        name: 'Registering a death',
                        url: 'https://www.eservices.gov.za/tonkana/category/retirementDeath.xhtml',
                    },
                ]
            },
        ]
    },
    {
        icon: 'google-earth',
        title: 'Citizenship & Immigration',
        subCategories: [
            {
                name: 'Citizenship',
                subs: [
                    {
                        name: 'Personal Identification',
                        url: 'https://www.gov.za/services/personal-identification',
                        canApply: true,
                        price: 179.00
                    },
                    {
                        name: 'Voting',
                        url: 'https://www.gov.za/services/voting',
                    },
                ]
            },
            {
                name: 'Information from government',
                subs: [
                    {
                        name: 'National Automated Archival Information Retrieval System',
                        url: 'https://www.gov.za/services/services-residents/information-government/national-automated-archival-information',
                    },
                    {
                        name: 'Access to information',
                        url: 'https://www.gov.za/services/services-residents/information-government/access-information',
                    },
                ]
            },
            {
                name: 'Travel outside SA',
                subs: [
                    {
                        name: 'Legalising official documents and end user certificates',
                        url: 'https://www.gov.za/services/services-residents/travel-outside-sa/legalising-official-documents-and-end-user',
                    },
                    {
                        name: 'Advice to South Africans in the event of death abroad',
                        url: 'https://www.gov.za/services/services-residents/travel-outside-sa/advice-south-africans-event-death-abroad',
                    },
                    {
                        name: 'Advice for South African nationals travelling abroad',
                        url: 'https://www.gov.za/services/services-residents/travel-outside-sa/advice-south-africans-event-death-abroad',
                    },
                    {
                        name: 'Consular services',
                        url: 'https://www.gov.za/services/services-residents/travel-outside-sa/consular-services',
                    },
                    {
                        name: 'Advice to South Africans in the event of arrest abroad',
                        url: 'https://www.gov.za/services/services-residents/travel-outside-sa/advice-south-africans-event-arrest-abroad',
                    },
                ]
            },
        ]
    }
];