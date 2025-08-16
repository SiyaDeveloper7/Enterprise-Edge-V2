import { FuseNavigationItem } from '@fuse/components/navigation';

export const defaultNavigation: FuseNavigationItem[] = [
    {
        id: 'dashboard',
        title: 'Dashboard',
        type: 'basic',
        icon: 'heroicons_outline:chart-pie',
        link: '/dashboard',
    },
    {
        id: 'members',
        title: 'Members',
        type: 'collapsable',
        icon: 'mat_outline:people',
        children: [
            {
                id: 'approved',
                title: 'Valid',
                type: 'basic',
                icon: 'mat_outline:inventory',
                link: '/members/approved',
            },
            {
                id: 'pending',
                title: 'Invalid',
                type: 'basic',
                icon: 'mat_outline:pending_actions',
                link: '/members/pending',
            },
        ]
    },
    {
        id: 'eservices',
        title: 'E-Services',
        type: 'basic',
        icon: 'heroicons_outline:cash',
        link: '/eservices',
    },
    {
        id: 'partners',
        title: 'Partners',
        type: 'basic',
        icon: 'mat_solid:group',
        link: '/partners',
    },
    {
        id: 'incidents',
        title: 'Incidents',
        type: 'basic',
        icon: 'heroicons_outline:exclamation-circle',
        link: '/incidents',
    },
    {
        id: 'indigent',
        title: 'Indigent',
        type: 'basic',
        icon: 'mat_outline:money',
        link: '/indigent',
    },
    {
        id: 'settings',
        title: 'Settings',
        type: 'basic',
        icon: 'mat_outline:settings',
        link: '/settings'
    },
];
