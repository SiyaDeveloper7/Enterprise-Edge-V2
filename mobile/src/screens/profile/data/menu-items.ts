type MenuType = {
    icon: string;
    text: string;
    isDisabled: boolean;
    route?: string;
}
const menuItems: MenuType[] = [
    {
        icon: 'person-circle-outline',
        text: 'Profile',
        isDisabled: true,
        route: 'Profile'
    },
    {
        icon: 'settings-outline',
        text: 'Settings',
        isDisabled: true,
        route: 'Settings'
    },
    {
        icon: 'log-out-outline',
        isDisabled: false,
        text: 'Log out'
    },
];

export { menuItems, MenuType };